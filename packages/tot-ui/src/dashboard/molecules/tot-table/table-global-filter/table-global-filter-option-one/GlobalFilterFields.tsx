"use client";

import { Field, FieldArray, ErrorMessage, useFormikContext } from "formik";
import { PlusCircle } from "lucide-react";
import { Button } from "../../../../../common";
import { emptyFilter } from "./helpers";
import { useTranslate } from "../../../../../hooks";
import { FormField } from "../../../../../common";

type FilterOption = {
  name: string;
  label: string;
  type: any;
  options?: string[];
  defaultValue?: string;
};

interface GlobalFilterFieldsProps {
  modifiedFilters: FilterOption[];
}

export const GlobalFilterFields = ({
  modifiedFilters,
}: GlobalFilterFieldsProps) => {
  const { values, setFieldValue, getFieldProps, getFieldMeta } =
    useFormikContext();
  const t = useTranslate("table");
  const valuesAny = values as any;

  const renderValueField = (column: string, index: number) => {
    const selectedColumn = modifiedFilters.find((col) => col.name === column);
    const fieldProps = getFieldProps(`filters.${index}.value`);
    const meta = getFieldMeta(`filters.${index}.value`);

    if (!selectedColumn) {
      return (
        <Field
          name={`filters.${index}.value`}
          type="text"
          disabled={true}
          className="w-full px-3 !h-[32px] border border-gray-300 rounded-md focus:outline-none bg-gray-100"
        />
      );
    }

    if (
      selectedColumn.type === "select" ||
      selectedColumn.type.includes("lookup")
    ) {
      return (
        <div className="w-full z-10000 h-[32px]">
          <FormField
            name={`filters.${index}.value`}
            type={selectedColumn.type}
            className="w-full"
            id={`filters.${index}.value`}
            invalid={meta.touched && !!meta.error}
            onBlur={fieldProps.onBlur}
            onChange={fieldProps.onChange}
            value={fieldProps.value}
          />
        </div>
      );
    }

    return (
      <FormField
        name={`filters.${index}.value`}
        type={selectedColumn.type}
        className="w-full !h-[32px]"
        id={`filters.${index}.value`}
        invalid={meta.touched && !!meta.error}
        onBlur={fieldProps.onBlur}
        onChange={fieldProps.onChange}
        value={fieldProps.value}
      />
    );
  };

  return (
    <FieldArray name="filters">
      {({ push, remove }) => (
        <div className="space-y-4">
          {valuesAny?.filters.map((filter: any, index: number) => (
            <div className="grid grid-cols-12 gap-2 lg:gap-4" key={index}>
              <div className="col-span-5 lg:col-span-3">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t("selectColumn")}
                </label>
                <Field
                  as="select"
                  name={`filters.${index}.key`}
                  className="w-full px-3 border border-gray-300 rounded-md focus:outline-none !h-[32px]"
                  onChange={(e: any) => {
                    const selected = e.target.value;
                    const matched = modifiedFilters.find(
                      (m) => m.name === selected,
                    );
                    setFieldValue(`filters.${index}.key`, selected);
                    setFieldValue(
                      `filters.${index}.value`,
                      matched?.defaultValue || "",
                    );
                  }}
                >
                  <option value="">{t("columnName")}</option>
                  {modifiedFilters.map((column) => (
                    <option key={column.name} value={column.name}>
                      {column.label}
                    </option>
                  ))}
                </Field>
                <ErrorMessage
                  name={`filters.${index}.key`}
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div className="col-span-5 lg:col-span-3">
                <label className="block text-sm font-medium text-gray-700 mb-1">
                  {t("value")}
                </label>
                {renderValueField(filter.key, index)}
                <ErrorMessage
                  name={`filters.${index}.value`}
                  component="div"
                  className="text-red-500 text-xs mt-1"
                />
              </div>

              <div className="col-span-2 lg:col-span-1 lg:col-start-12 pt-6 text-end">
                <button
                  type="button"
                  onClick={() => remove(index)}
                  className="text-red-500 hover:text-red-700 text-sm"
                >
                  {t("remove")}
                </button>
              </div>
            </div>
          ))}
          {!(valuesAny.filters.length >= modifiedFilters.length) && (
            <div className="flex justify-between items-center mt-6">
              <Button
                type="button"
                variant="outline"
                aria-label={t("addFilter")}
                onClick={() => push(emptyFilter)}
                className="flex items-center gap-1 border-gray-300"
              >
                <PlusCircle className="h-4 w-4 text-primary-300" />{" "}
                {t("addFilter")}
              </Button>
            </div>
          )}
        </div>
      )}
    </FieldArray>
  );
};
