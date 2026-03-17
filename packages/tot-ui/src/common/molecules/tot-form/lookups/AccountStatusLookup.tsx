"use client";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { Actions } from "@tot/core";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const AccountStatusLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;
  return (
    <BaseLookup<object, string, typeof Actions.rest.setting.getAccountStatuses>
      fetcher={() => Actions.rest.setting.getAccountStatuses()}
      responseDTOExtractor={(response) =>
        response?.data?.data?.allowedValues ?? []
      }
      maxItemsDTOExtractor={(response) =>
        response?.data?.data?.allowedValues?.length ??
        LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper({
          returnWholeObject: lookupReturnedValueType === "object",
        })
      }
      {...props}
    />
  );
};
