"use client";

import { Actions, DTO } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const CountriesLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      object,
      DTO.ICountriesDTO,
      typeof Actions.rest.setting.getCountries
    >
      fetcher={() => Actions.rest.setting.getCountries()}
      responseDTOExtractor={(response) => response?.data?.data ?? []}
      maxItemsDTOExtractor={(response) =>
        response?.data?.data?.length ?? LookupConstants.defaultMaxItems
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
