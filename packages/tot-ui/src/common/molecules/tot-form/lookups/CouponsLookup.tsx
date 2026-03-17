"use client";

import z from "zod";

import { Actions, PromotionSchema } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { DTO } from "@tot/core";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const CouponsLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      z.infer<typeof PromotionSchema.searchPromotionsCoupons>,
      DTO.IPromotionsCouponDTO,
      typeof Actions.rest.promotion.searchPromotionsCoupon
    >
      keySearch={props?.lookups?.keySearch ?? LookupConstants.keyword}
      filterObject={{
        take: LookupConstants.defaultTake,
        responseGroup: "none",
        ...props?.lookups?.filterObject,
      }}
      fetcher={Actions.rest.promotion.searchPromotionsCoupon}
      responseDTOExtractor={(response) => response?.data?.data?.results ?? []}
      maxItemsDTOExtractor={(response) =>
        response?.data?.data?.totalCount ?? LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper({
          returnWholeObject: lookupReturnedValueType === "object",
          labelKey: "code",
          valueKey: "code",
        })
      }
      {...props}
    />
  );
};
