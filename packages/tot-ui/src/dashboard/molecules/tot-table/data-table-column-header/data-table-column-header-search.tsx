"use client";
import React from "react";
import { ListFilter } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  Button,
} from "../../../../common/atoms";

import { Utils } from "../../../../utils";

import { useTranslate } from "../../../../hooks";
import { FormFieldType } from "../../../../common";
import { FormControl } from "../../../organisms";

export function DataTableColumnHeaderSearch<TData>({
  searchParam,
  filters,
  modifyQueryParams,
  createQueryFromObject,
}: {
  searchParam: any;
  filters: Array<FormFieldType>;
  modifyQueryParams: (key?: string | Array<string>) => void;
  createQueryFromObject: (queryObject: Record<string, any>) => void;
}) {
  const t = useTranslate("table");
  const modifiedFilters =
    filters?.map((filter) => {
      let filtersObjects: { [key: string]: any } = {};
      const filterParamValue = searchParam.get(filter.name);

      if (filterParamValue)
        filtersObjects = Utils.convertQueryParamToObject({
          [filter.name]: filterParamValue,
        });

      const filterValue = filtersObjects
        ? filtersObjects[filter.name]?.value
        : "";

      return {
        ...filter,
        defaultValue: filterValue,
      };
    }) || [];

  const filterKeys = modifiedFilters?.map((filter) => filter.name);

  const hasValue = modifiedFilters?.some((filter) => filter.defaultValue);

  const onSubmit = (values: any) => {
    const queryObject = Utils.convertObjectToQueryParam(values);
    createQueryFromObject(queryObject);
  };

  const ActionComponent = ({ children }: { children: React.ReactNode }) => {
    return (
      <div className="flex w-full items-center justify-between gap-3">
        <DropdownMenuItem asChild className="cursor-pointer">
          <Button
            variant="outline"
            className="w-[50%]"
            type="reset"
            aria-label={t("CLEAR")}
            onClick={() => modifyQueryParams(filterKeys)}
          >
            {t("CLEAR")}
          </Button>
        </DropdownMenuItem>
        <DropdownMenuItem asChild className="cursor-pointer">
          <Button
            variant="default"
            type="submit"
            className="w-[50%]"
            aria-label={t("APPLY")}
          >
            {t("APPLY")}
          </Button>
        </DropdownMenuItem>
      </div>
    );
  };

  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label="search"
          variant="ghost"
          className={`${hasValue ? "bg-primary-200" : ""}`}
        >
          <ListFilter
            width={20}
            height={20}
            className={`text-gray-600 ${hasValue ? "text-primary-300" : ""}`}
          />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="w-[200px] h-full p-3 rounded-lg">
        <FormControl
          fields={modifiedFilters}
          onSubmit={onSubmit}
          ActionComponent={ActionComponent}
        />
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
