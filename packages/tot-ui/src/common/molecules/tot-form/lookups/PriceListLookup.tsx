"use client";

import z from "zod";

import { Actions, PriceSchema, DTO } from "@tot/core";

import { FormSelect, IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const PriceListLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      z.infer<typeof PriceSchema.searchPriceList>,
      DTO.IPriceListDTO,
      typeof Actions.rest.price.searchPriceList
    >
      keySearch={props?.lookups?.keySearch ?? LookupConstants.keyword}
      fetcher={Actions.rest.price.searchPriceList}
      responseDTOExtractor={(response) => response?.data?.data?.results ?? []}
      maxItemsDTOExtractor={(response) =>
        response?.data?.data?.totalCount ?? LookupConstants.defaultMaxItems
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
