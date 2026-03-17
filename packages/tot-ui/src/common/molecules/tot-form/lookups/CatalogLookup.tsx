"use client";
import z from "zod";
import { Actions, CatalogSchema, DTO } from "@tot/core";
import { ILookupProps } from "./lookupTypes";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const CatalogLookup = (props: ILookupProps) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      z.infer<typeof CatalogSchema.searchCatalog>,
      DTO.ICatalogDTO,
      typeof Actions.rest.catalog.searchCatalog
    >
      keySearch={props?.lookups?.keySearch ?? LookupConstants.keyword}
      filterObject={{
        take: LookupConstants.defaultTake,
        ...props?.lookups?.filterObject,
      }}
      fetcher={Actions.rest.catalog.searchCatalog}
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
