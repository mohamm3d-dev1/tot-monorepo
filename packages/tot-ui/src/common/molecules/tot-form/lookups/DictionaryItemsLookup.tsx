"use client";

import z from "zod";
import { useLocale } from "next-intl";

import { Actions, DTO, DynamicPropertySchema } from "@tot/core";
// import { getLanguageCode, LocaleTypes } from '../../../../i18n/navigation';

import { FormSelect, IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const DictionaryItemsLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading"> & {
    propertyId: string;
    objectType: string;
  }
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      z.infer<typeof DynamicPropertySchema.searchDictionaryItems>,
      DTO.IDictionaryItemDTO,
      typeof Actions.rest.dynamicProperty.searchDictionaryItems
    >
      filterObject={{
        propertyId: props.propertyId,
        objectType: props.objectType,
        type: "store",
        ...props?.lookups?.filterObject,
      }}
      fetcher={Actions.rest.dynamicProperty.searchDictionaryItems}
      responseDTOExtractor={(response) =>
        (response?.data?.data as Array<DTO.IDictionaryItemDTO>) ?? []
      }
      maxItemsDTOExtractor={(response) =>
        (response?.data?.data as Array<DTO.IDictionaryItemDTO>)?.length ??
        LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper<DTO.IDictionaryItemDTO>({
          valueKey: (item) => ({
            value: item.displayNames?.at(0)?.name ?? item.name,
            valueId: item.id,
          }),
          labelKey: (item) => item.displayNames?.at(0)?.name ?? item.name,
          returnWholeObject: lookupReturnedValueType === "object",
        })
      }
      {...props}
    />
  );
};
