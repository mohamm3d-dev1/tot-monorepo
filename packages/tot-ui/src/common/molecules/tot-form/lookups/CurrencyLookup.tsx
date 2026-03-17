"use client";

import { Actions, DTO } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const CurrencyLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;
  return (
    <BaseLookup<
      object,
      DTO.ICurrencyDTO,
      typeof Actions.rest.price.getCurrencies
    >
      fetcher={() => Actions.rest.price.getCurrencies()}
      responseDTOExtractor={(response) => response?.data?.data ?? []}
      maxItemsDTOExtractor={(response) =>
        response?.data?.data?.length ?? LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper({
          labelKey: "name",
          valueKey: "name",
          returnWholeObject: lookupReturnedValueType === "object",
        })
      }
      {...props}
    />
  );
};
