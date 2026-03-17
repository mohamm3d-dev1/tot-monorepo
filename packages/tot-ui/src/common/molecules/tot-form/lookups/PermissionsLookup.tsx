"use client";

import { Actions, DTO } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const PermissionsLookup = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      object,
      DTO.IPermissionDTO,
      typeof Actions.rest.role.searchPermissions
    >
      fetcher={() => Actions.rest.role.searchPermissions()}
      responseDTOExtractor={(response) => response?.data?.data ?? []}
      maxItemsDTOExtractor={(response) =>
        response?.data?.data?.length ?? LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper<DTO.IPermissionDTO>({
          valueKey: (item) => ({
            id: item.id ?? "",
            name: item.name ?? "",
          }),
          labelKey: (item) => item.name ?? "",
          returnWholeObject: lookupReturnedValueType === "object",
        })
      }
      {...props}
    />
  );
};
