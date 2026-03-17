"use client";

import z from "zod";
import { Actions, DTO, RoleSchema } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const RolesLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      z.infer<typeof RoleSchema.searchRole>,
      DTO.IRoleDTO,
      typeof Actions.rest.role.searchRole
    >
      keySearch={props?.lookups?.keySearch ?? LookupConstants.keyword}
      filterObject={{
        take: LookupConstants.defaultTake,
        ...props?.lookups?.filterObject,
      }}
      fetcher={Actions.rest.role.searchRole}
      responseDTOExtractor={(response) => response?.data?.data?.results ?? []}
      maxItemsDTOExtractor={(response) =>
        response?.data?.data?.totalCount ?? LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper<DTO.IRoleDTO>({
          valueKey: (item) => ({
            id: item.id ?? "",
            name: item.name ?? "",
          }),
          labelKey: "name",
          returnWholeObject: lookupReturnedValueType === "object",
        })
      }
      {...props}
    />
  );
};
