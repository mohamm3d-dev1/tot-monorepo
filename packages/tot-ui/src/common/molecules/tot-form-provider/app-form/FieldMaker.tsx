"use client";

import React from "react";
import { Field } from "formik";
import { FormFieldType } from "./FormMaker.types";
import { InputProvider } from "../input-provider/InputProvider";
import FormFile from "../form-file/FormFile";
import { Label } from "../../../atoms";
import { FormSelect } from "../form-select";
import { ColorPickerField } from "../../form-color";
import { TreeField } from "../../tot-form";

interface IFormMakerProps {
  fields: FormFieldType[];
  handling: any;
  option?: "basic" | "outline" | "underlined";
}

const FieldMaker = (props: IFormMakerProps) => {
  const { fields, handling } = props;

  const renderField = (elem: FormFieldType, indx: number) => {
    const {
      id,
      label,
      name,
      placeholder,
      type,
      design,
      children,
      html,
      max,
      min,
      as,
      col = 6,
      borderColor,
      options,
      ...rest
    } = elem;
    let column;
    switch (col) {
      case 2:
        column = "col-span-2";
        break;
      case 3:
        column = "col-span-3";
        break;
      case 6:
        column = "col-span-6";
    }
    const fieldProps = {
      name,
      placeholder,
      borderColor,
      id: id || name,
      value: handling.values[name!] ?? "",
      ...handling.getFieldProps({ name }),
      ...rest,
    };

    if (type === "hidden") {
      return null;
    }

    if (type === "file") {
      return (
        <div
          className={`p-0 ${column}`}
          key={id || "form-elem-" + indx.toString()}
        >
          <div className={design}>
            {label && (
              <Label htmlFor={id || name} className="label">
                {label}
              </Label>
            )}
            <FormFile {...fieldProps} type={type} max={max} min={min} />
            {handling.touched[name!] && handling.errors[name!] && (
              <small className="text-red-700">
                {handling.touched[name!] && handling.errors[name!]}
              </small>
            )}
          </div>
        </div>
      );
    }

    if (type === "select") {
      return (
        <div
          className={`p-0 ${column}`}
          key={id || "form-elem-" + indx.toString()}
        >
          <div className={design}>
            {label && (
              <Label htmlFor={id || name} className="label text-gray-400 pb-2">
                {label}
              </Label>
            )}
            <FormSelect {...fieldProps} className="form-control rounded">
              {children}
            </FormSelect>
            {handling.touched[name!] && handling.errors[name!] && (
              <small className="text-red-700">
                {handling.touched[name!] && handling.errors[name!]}
              </small>
            )}
          </div>
        </div>
      );
    }

    if (as) {
      return (
        <div
          className={`p-0 ${column}`}
          key={id || "form-elem-" + indx.toString()}
        >
          <div className={design}>
            {label && (
              <Label htmlFor={id || name} className="label">
                {label}
              </Label>
            )}
            <Field {...fieldProps} as={as} className="form-control rounded">
              {children}
            </Field>
            {handling.touched[name!] && handling.errors[name!] && (
              <small className="text-red-700">
                {handling.touched[name!] && handling.errors[name!]}
              </small>
            )}
          </div>
        </div>
      );
    }

    if (type === "html") {
      return (
        <React.Fragment key={id || "form-elem-" + indx.toString()}>
          {html}
        </React.Fragment>
      );
    }

    if (type === "color") {
      return <ColorPickerField name="color" />;
    }
    if (type === "tree") {
      return <TreeField options={options} name={elem.name ?? "tree"} />;
    }

    return (
      <div
        className={`p-0 ${column}`}
        key={id || "form-elem-" + indx.toString()}
      >
        <div className={design}>
          {label && (
            <Label htmlFor={id || name} className="label pb-2 text-gray-400">
              {label}
            </Label>
          )}
          <Field
            {...fieldProps}
            type={type}
            as={InputProvider}
            className="form-control rounded"
          />
          {handling.touched[name!] && handling.errors[name!] && (
            <small className="text-red-700">
              {handling.touched[name!] && handling.errors[name!]}
            </small>
          )}
        </div>
      </div>
    );
  };

  return <div className="grid grid-cols-6">{fields.map(renderField)}</div>;
};

export default FieldMaker;
