"use client";

import z from "zod";

import { Actions, CategorySchema, DTO } from "@tot/core";
// import { useTranslate } from '@app/hooks';

import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { Utils } from "../../../../utils";
import { createOptionMapper } from "./helpers";

export const CategoryLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const catalogId = props?.catalogId;
  const { lookupReturnedValueType = "string" } = props;
  return (
    <BaseLookup<
      z.infer<typeof CategorySchema.searchCategory>,
      DTO.ICatalogDTO,
      typeof Actions.rest.category.searchCategory
    >
      filterObject={{
        ...{
          take: LookupConstants.defaultTake,
          ...props?.lookups?.filterObject,
        },
        catalogIds: catalogId ? [catalogId] : undefined,
      }}
      fetcher={Actions.rest.category.searchCategory}
      responseDTOExtractor={(response) => response?.data?.data?.items ?? []}
      maxItemsDTOExtractor={(response) =>
        response?.data?.data?.totalCount ?? LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper({
          returnWholeObject: lookupReturnedValueType === "object",
        })
      }
      dependencies={Utils.cleanEmptyArray([
        ...(props?.dependencies ?? []),
        catalogId,
      ])}
      {...props}
    />
  );
};
