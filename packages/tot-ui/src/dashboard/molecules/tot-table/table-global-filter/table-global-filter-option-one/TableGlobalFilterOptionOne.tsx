"use client";

import React from "react";
import * as Yup from "yup";

import { Utils } from "../../../../../utils";
import { Button } from "../../../../../common";
import type { IDataTableGlobalFilter } from "../TableGlobalFilterTypes";
import { FormControl } from "../../../../organisms";
import { useTranslate } from "../../../../../hooks";
import { GlobalFilterFields } from "./GlobalFilterFields";
import {
  mergeFilters,
  processFilters,
  createFilterObject,
  convertToFiltersArray,
  getFiltersFromColumns,
} from "./helpers";

export function TableGlobalFilterOptionOne<TData>({
  newColumns,
  searchParams,
  onApply,
  onCancel,
  filterObject,
  extraGlobalFilters = [],
}: IDataTableGlobalFilter<TData>) {
  const t = useTranslate("table");

  // Extract filters from columns
  const filtersFields = getFiltersFromColumns(newColumns);

  // Merge column filters with extra global filters
  const allFilters = mergeFilters(filtersFields, extraGlobalFilters);

  // Process filters with search params
  const modifiedFilters = processFilters(allFilters, searchParams);

  // Create filter object from modified filters
  const modFilterObject = createFilterObject(modifiedFilters);

  // Convert to array format for form handling
  const filtersArray = convertToFiltersArray(modFilterObject);

  const initialValues = {
    filters: filtersArray,
  };

  const filterLength = Object.keys(filterObject ?? {}).length > 0;

  const validationSchema = Yup.object().shape({
    filters: Yup.array().of(
      Yup.object().shape({
        key: Yup.string().required(t("keyRequired")),
        value: Yup.string().when("key", {
          is: (val: string) => val && val.length > 0,
          then: (schema) => schema.required(t("valueRequired")),
          otherwise: (schema) => schema,
        }),
      }),
    ),
  });

  return (
    <React.Fragment>
      {allFilters.length > 1 ? (
        <FormControl
          fields={[]}
          className={`!flex gap-3 flex-col pt-3`}
          ActionComponent={() => <></>}
          onSubmit={(values: any) => {
            const { filters } = values;
            const query = Utils.convertObjectToQueryParam(filters);
            onApply && onApply(query);
            onCancel && onCancel();
          }}
          initialValues={initialValues}
          validationSchema={validationSchema}
        >
          <GlobalFilterFields modifiedFilters={modifiedFilters} />
          <div className="flex items-center justify-end space-x-2 w-full">
            <Button
              aria-label={t("cancel")}
              className="underline text-primary-300"
              variant="ghost"
              onClick={() => {
                onCancel && onCancel();
              }}
            >
              {t("cancel")}
            </Button>
            <Button
              className="border-gray-300 text-black border rounded-[6px]"
              aria-label={t("apply")}
              variant="outline"
              type="submit"
            >
              {t("apply")}
            </Button>
          </div>
        </FormControl>
      ) : (
        <React.Fragment>
          <FormControl
            fields={[]}
            className={`!flex gap-3 flex-col pt-3`}
            ActionComponent={() => <></>}
            onSubmit={(values: any) => {
              const { filters } = values;
              const query = Utils.convertObjectToQueryParam(filters);
              onApply && onApply(query);
              onCancel && onCancel();
            }}
            initialValues={initialValues}
            validationSchema={validationSchema}
          >
            <GlobalFilterFields modifiedFilters={modifiedFilters} />
            <div className="flex items-center justify-end space-x-2 w-full">
              <Button
                aria-label={t("cancel")}
                className="underline text-primary-300"
                variant="ghost"
                onClick={() => {
                  onCancel && onCancel();
                }}
              >
                {t("cancel")}
              </Button>
              <Button
                className="border-gray-300 text-black border rounded-[6px]"
                aria-label={t("apply")}
                variant="outline"
                type="submit"
              >
                {t("apply")}
              </Button>
            </div>
          </FormControl>
        </React.Fragment>
      )}
    </React.Fragment>
  );
}
