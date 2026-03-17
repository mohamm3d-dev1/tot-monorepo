"use client";

import z from "zod";

import { Actions, DTO, DynamicPropertySchema } from "@tot/core";
// import { getLanguageCode, LocaleTypes } from '@navigation';

import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const CatalogDictionaryItemsLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading"> & {
    propertyId: string;
  }
) => {
  const languageCode = props.locale ?? "ar-EG";
  return (
    <BaseLookup<
      z.infer<typeof DynamicPropertySchema.searchCatalogDictionaryItems>,
      DTO.ICatalogDictionaryItemDTO,
      typeof Actions.rest.dynamicProperty.searchCatalogDictionaryItems
    >
      filterObject={{
        propertyIds: [props.propertyId],
        ...props?.lookups?.filterObject,
      }}
      fetcher={Actions.rest.dynamicProperty.searchCatalogDictionaryItems}
      responseDTOExtractor={(response) => response?.data?.data?.results ?? []}
      maxItemsDTOExtractor={(response) =>
        response?.data?.data?.totalCount ?? LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper<DTO.ICatalogDictionaryItemDTO>({
          valueKey: (item) => ({
            value:
              (
                item.localizedValues?.find(
                  (i) => i.languageCode === languageCode
                ) ?? item.localizedValues?.at(0)
              )?.value ?? item.alias,
            valueId: item.id,
          }),
          labelKey: (item) =>
            (
              item.localizedValues?.find((i) => i.languageCode === "ar-EG") ??
              item.localizedValues?.at(0)
            )?.value ?? item.alias,
        })
      }
      {...props}
    />
  );
};
