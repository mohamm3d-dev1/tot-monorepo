"use client";
import z from "zod";

import { Actions, PromotionSchema } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { DTO } from "@tot/core";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const PromotionLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      z.infer<typeof PromotionSchema.searchPromotion>,
      DTO.IPromotionDTO,
      typeof Actions.rest.promotion.searchPromotions
    >
      keySearch={props?.lookups?.keySearch ?? LookupConstants.keyword}
      filterObject={{
        take: LookupConstants.defaultTake,
        responseGroup: "none",
        ...props?.lookups?.filterObject,
      }}
      fetcher={Actions.rest.promotion.searchPromotions}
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
