"use client";

import { LookupConstants } from "../../helpers";
import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { createOptionMapper } from "./helpers";
import { ITimezone } from "./lookupTypes";

type TimezoneFetcher = () => Promise<{ data: ITimezone[] }>;

export const TimezonesLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<object, ITimezone, TimezoneFetcher>
      fetcher={async () => {
        const module = await import("../../helpers");
        return { data: module.Timezones };
      }}
      responseDTOExtractor={(response) => response?.data ?? []}
      maxItemsDTOExtractor={(response) =>
        response?.data?.length ?? LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper({
          valueKey: (item) => item.utc?.at(0),
          labelKey: (item) => item.text,
          returnWholeObject: lookupReturnedValueType === "object",
        })
      }
      {...props}
    />
  );
};
