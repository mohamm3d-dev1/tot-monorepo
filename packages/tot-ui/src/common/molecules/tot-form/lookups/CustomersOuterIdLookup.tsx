"use client";
import z from "zod";
import { Actions, CustomerSchema, DTO } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const CustomersOuterIdLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      z.infer<typeof CustomerSchema.searchCustomer>,
      DTO.ICustomerDTO,
      typeof Actions.rest.customer.searchCustomer
    >
      keySearch={props?.lookups?.keySearch ?? LookupConstants.keyword}
      filterObject={{
        take: LookupConstants.defaultTake,
        ...props?.lookups?.filterObject,
      }}
      fetcher={Actions.rest.customer.searchCustomer}
      responseDTOExtractor={(response) => {
        return response?.data?.data?.results
          ? response?.data?.data.results?.filter((item) => item.outerId)
          : [];
      }}
      maxItemsDTOExtractor={(response) =>
        response?.data?.data?.totalCount ?? LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper({
          returnWholeObject: lookupReturnedValueType === "object",
          labelKey: "outerId",
          valueKey: "outerId",
        })
      }
      {...props}
    />
  );
};
