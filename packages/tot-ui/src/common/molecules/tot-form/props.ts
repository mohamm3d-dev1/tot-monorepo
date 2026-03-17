import { FormikConfig, FormikHelpers } from "formik";
import React from "react";
import { IModalProps } from "../../../common";
import { AtLeastOne } from "../../../utils";

export type FormInputTypes =
  | "text"
  | "email"
  | "select"
  | "file"
  | "radio"
  | "checkbox"
  | "switch"
  | "textarea"
  | "button"
  | "reset"
  | "submit"
  | "date"
  | "datetime-local"
  | "input-with-prefix"
  | "hidden"
  | "image"
  | "month"
  | "number"
  | "range"
  | "search"
  | "tel"
  | "url"
  | "tree"
  | "week"
  | "password"
  | "datetime"
  | "time"
  | "color"
  | "editor"
  | "component"
  | "catalog-lookup"
  | "language-lookup"
  | "category-lookup"
  | "tax-lookup"
  | "orderStatus-lookup"
  | "store-lookup"
  | "promotions-lookup"
  | "coupons-lookup"
  | "contactStatues-lookup"
  | "organization-lookup"
  | "member-lookup"
  | "countries-lookup"
  | "priceList-lookup"
  | "currency-lookup"
  | "permissions-lookup"
  | "role-lookup"
  | "accountTypes-lookup"
  | "accountStatuses-lookup"
  | "roles-lookup"
  | "reviewType-lookup"
  | "measureUnits-lookup"
  | "wightUnits-lookup"
  | "associationType-lookup"
  | "product-lookup"
  | "fulfillmentCenter-lookup"
  | "imageCategories-lookup"
  | "userGroups-lookup"
  | "timezones-lookup"
  | "customersOuterId-lookup"
  | "employeesOuterId-lookup"
  | "warehousesOuterId-lookup"
  | "vendorsOuterId-lookup"
  | "dictionaryItems-lookup"
  | "catalogDictionaryItems-lookup"
  | "menu-type-lookup"
  | "categoryTree-lookup";

export interface FormikValues {
  [field: string]: any;
}

type FormFieldBase = {
  name: string;
  type: FormInputTypes;
  id?: string;
  col?: 2 | 3 | 6;
  priority?: number;
  readOnly?: boolean | undefined;
  validation?: any;
  aliases?: {
    aliasesFields: Array<
      FormFieldType & {
        valueResolver?: (alias: string, propVal: any) => any;
        validation?: any | (() => any);
      }
    >;
    aliasesResolver: (values: any) => any;
  };
  defaultValue?: any;
  onElementChange?: (e: React.ChangeEvent<any>, values: any) => void;
  formikhelper?: FormikConfig<any>;
  className?: string;
  fieldClassName?: string;
  [key: string]: any;
};

export type FormFieldType = FormFieldBase &
  AtLeastOne<{ label?: string; placeholder?: string }, "label" | "placeholder">;

export interface IFormNodeType {
  component: React.ReactNode;
  priority?: number;
}

export interface IFormControl<Values extends FormikValues = FormikValues> {
  fields: Array<FormFieldType | IFormNodeType>;
  withAdvancedLink?: { label?: string; url: string };
  isLoading?: boolean;
  initialValues?: any;
  validationSchema?: any | (() => any);
  modalProps?: Omit<IModalProps, "content">;
  onSubmit: (
    values: Values,
    formikHelpers: FormikHelpers<Values>
  ) => void | Promise<any>;
  onCancel?: () => void;
  submitLabel?: string | undefined;
  cancelLabel?: string | undefined;
  children?: React.ReactNode;
  className?: string;
  ActionComponent?: React.ComponentType<any>;
  FieldComponent?: React.ComponentType<any>;
  formId?: string;
}

export interface IFormSettings {
  readonlyInputs?: Array<string>;
}
