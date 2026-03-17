"use client";

import { Actions } from "@tot/core";
import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const ImageCategoriesLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<object, string, typeof Actions.rest.setting.getImageCategories>
      fetcher={() => Actions.rest.setting.getImageCategories()}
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
