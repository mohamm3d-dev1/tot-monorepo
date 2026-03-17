"use client";

import { Actions } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

type contentLink = {
  label: string;
  value: string;
  path: string;
};
export const ContentLinksLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      object,
      contentLink,
      typeof Actions.rest.store.storeContentLinks
    >
      fetcher={() => Actions.rest.store.storeContentLinks()}
      responseDTOExtractor={(response) => response?.data?.data ?? []}
      maxItemsDTOExtractor={(response) =>
        response?.data?.data?.length ?? LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper({
          labelKey: "label",
          valueKey: "value",
          returnWholeObject: lookupReturnedValueType === "object",
        })
      }
      {...props}
    />
  );
};
