"use client";
import z from "zod";

import { Actions, DTO, MemberSchema } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { Models } from "@tot/core";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const MemberLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading"> & {
    dataFilter: Models.SearchMemberFilterInputs;
  }
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      z.infer<typeof MemberSchema.searchMembers>,
      DTO.IMemberDTO,
      typeof Actions.rest.member.searchMembers
    >
      keySearch={props?.lookups?.keySearch ?? LookupConstants.keyword}
      filterObject={{
        take: LookupConstants.defaultTake,
        ...props.dataFilter,
        ...props?.lookups?.filterObject,
      }}
      fetcher={Actions.rest.member.searchMembers}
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
