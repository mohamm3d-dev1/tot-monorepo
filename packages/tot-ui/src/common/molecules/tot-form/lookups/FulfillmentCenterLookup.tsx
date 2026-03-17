"use client";

import z from "zod";

import { Actions, DTO, WarehouseSchema } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const FulfillmentCenterLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      z.infer<typeof WarehouseSchema.searchWarehouse>,
      DTO.IFulfillmentCenterDTO,
      typeof Actions.rest.warehouse.searchWarehouse
    >
      keySearch={props?.lookups?.keySearch ?? LookupConstants.keyword}
      filterObject={{
        take: LookupConstants.defaultTake,
        ...props?.lookups?.filterObject,
      }}
      fetcher={Actions.rest.warehouse.searchWarehouse}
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
