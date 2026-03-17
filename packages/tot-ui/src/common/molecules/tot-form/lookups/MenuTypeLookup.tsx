"use client";

import { LookupConstants } from "../../helpers";
import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { createOptionMapper } from "./helpers";

type MenuItem = { value: string; label: string };
type MenuTypeFetcher = () => Promise<{ data: MenuItem[] }>;

export const MenuTypeLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<object, MenuItem, MenuTypeFetcher>
      fetcher={async () => {
        const module = await import("../../helpers");
        return { data: module.menuTypes };
      }}
      responseDTOExtractor={(response) => response?.data ?? []}
      maxItemsDTOExtractor={(response) =>
        response?.data?.length ?? LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper({
          returnWholeObject: lookupReturnedValueType === "object",
          labelKey: "label",
          valueKey: "value",
        })
      }
      {...props}
    />
  );
};
