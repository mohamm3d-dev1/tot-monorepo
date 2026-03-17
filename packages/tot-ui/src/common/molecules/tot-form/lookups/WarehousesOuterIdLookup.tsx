"use client";

import z from "zod";

import { Actions, DTO, WarehouseSchema } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const WarehousesOuterIdLookup = (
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
