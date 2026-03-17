import { FormikHelpers } from "formik";
import { ReactNode } from "react";
import { Options } from "../../tot-form/tree/types";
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
  | "hidden"
  | "image"
  | "month"
  | "number"
  | "range"
  | "search"
  | "tel"
  | "url"
  | "week"
  | "password"
  | "datetime"
  | "time"
  | "color"
  | "editor"
  | "html"
  | "tree";

export interface FormikValues {
  [field: string]: any;
}

export interface FieldType {
  label?: string;
  name?: string;
  id?: string;
  placeholder?: string;
  type?: FormInputTypes;
  as?: FormInputTypes;
  col?: 2 | 3 | 6;
  readOnly?: boolean | undefined;
  design?: string;
  max?: number;
  min?: number;
  html?: ReactNode;
  borderColor?: string;
  onElementChange?: (e: React.ChangeEvent<any>, values: any) => void;
  [key: string]: any;
}
export type FormFieldType = FieldType & ({ type?: never } | { as?: never });

export interface IFormControl<Values extends FormikValues = FormikValues> {
  title?: string;
  subtitle?: string;
  initialValues: any;
  FieldComponent?: React.ComponentType<any>;
  validationSchema: any | (() => any);
  fields: Array<FormFieldType>;
  withAdvancedLink?: { label?: string; url: string };
  isLoading?: boolean;
  buttonText?: string;
  formId?: string;
  onSubmit: (
    values: Values,
    formikHelpers: FormikHelpers<Values>
  ) => void | Promise<any>;
  submitLabel?: string | undefined;
  cancelLabel?: string | undefined;
  children?: React.ReactNode;
  options?: Array<Options>;
}
export interface IFormFieldProps
  extends Omit<FormFieldType, "label" | "id" | "col"> {
  id: string;
  className: string;
  onBlur: {
    (e: React.FocusEvent<any, Element>): void;
    <T = any>(fieldOrEvent: T): T extends string ? (e: any) => void : void;
  };
  onChange: {
    (e: React.ChangeEvent<any>): void;
    <T_1 = string | React.ChangeEvent<any>>(
      field: T_1
    ): T_1 extends React.ChangeEvent<any>
      ? void
      : (e: string | React.ChangeEvent<any>) => void;
  };
  value: any;
  invalid: boolean;
}
