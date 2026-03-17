"use client";
import z from "zod";
import { Actions, DTO, EmployeeSchema } from "@tot/core";

import { IFormSelectProps, ISelectOption } from "../form-select";
import { BaseLookup } from "./BaseLookup";
import { LookupConstants } from "../../helpers";
import { createOptionMapper } from "./helpers";

export const EmployeesOuterId = (
  props: Omit<IFormSelectProps, "options" | "isLoading">
) => {
  const { lookupReturnedValueType = "string" } = props;

  return (
    <BaseLookup<
      z.infer<typeof EmployeeSchema.searchEmployee>,
      DTO.IEmployeeDTO,
      typeof Actions.rest.employee.searchEmployee
    >
      keySearch={props?.lookups?.keySearch ?? LookupConstants.keyword}
      filterObject={{
        take: LookupConstants.defaultTake,
        ...props?.lookups?.filterObject,
      }}
      fetcher={Actions.rest.employee.searchEmployee}
      responseDTOExtractor={(response) => {
        return response?.data?.data?.results
          ? response?.data?.data.results?.filter((item) => item.outerId)
          : [];
      }}
      maxItemsDTOExtractor={(response) =>
        response?.data?.data?.totalCount ?? LookupConstants.defaultMaxItems
      }
      transformer={
        props?.lookups?.transformer ??
        createOptionMapper({
          returnWholeObject: lookupReturnedValueType === "object",
          labelKey: "outerId",
          valueKey: "outerId",
        })
      }
      {...props}
    />
  );
};
