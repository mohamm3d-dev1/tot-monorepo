"use client";

import z from "zod";
import { Actions, DTO, ProductSchema } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const ProductsLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading"> & { dataFilter: any }
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      z.infer<typeof ProductSchema.searchProduct>,
      DTO.IProductDTO,
      typeof Actions.rest.product.searchProduct
    >
      keySearch={props?.lookups?.keySearch ?? "searchPhrase"}
      filterObject={{
        take: LookupConstants.defaultTake,
        ...props?.lookups?.filterObject,
      }}
      fetcher={Actions.rest.product.searchProduct}
      responseDTOExtractor={(response) => {
        const items = response?.data?.data?.items || [];
        const filterData =
          props?.dataFilter?.data?.map(
            (item: any) => item.associatedObjectId
          ) || [];

        const filteredItems = items.filter(
          (item) => !filterData.includes(item.id)
        );

        return filteredItems ?? [];
      }}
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
