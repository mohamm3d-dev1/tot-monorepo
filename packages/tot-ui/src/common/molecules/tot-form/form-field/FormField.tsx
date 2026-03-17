"use client";

import { FormSelect } from "../form-select";
import { LookupComponent } from "../lookups";
import { FormDatePicker } from "../form-picker";
import { Textarea } from "../../../../common/atoms";
import { IFormFieldProps } from "./FormField.types";
import { InputProvider } from "../../tot-input-provider/InputProvider";
import { ColorPickerField } from "../../../../common";
import { CheckboxField } from "../CheckboxField";
import { SwitchField } from "../SwitchField";
import { RadioField } from "../RadioField";
import { FileUploadField } from "../file-upload";
import { TreeField } from "../tree/TreeField";
import { FormEditor } from "../form-editor";
const FormField = (props: IFormFieldProps) => {
  const conditionType = props.type.includes("lookup") ? "lookup" : props.type;
  const { className, defaultValue, ...rest } = props;
  switch (conditionType) {
    case "text":
    case "email":
    case "number":
    case "url":
    case "password":
      return (
        <InputProvider name={props.name} className={className} {...rest} />
      );
    case "textarea":
      return <Textarea name={props.name} className={className} {...rest} />;
    case "checkbox":
      return (
        <CheckboxField disabled={props.readonly} name={props.name} {...props} />
      );
    case "select":
      return <FormSelect {...rest} className={className} />;
    case "color":
      return <ColorPickerField name={props.name} />;
    case "switch":
      return (
        <SwitchField disabled={props.readonly} name={props.name} {...props} />
      );
    case "radio":
      return (
        <RadioField
          disabled={props.readonly}
          name={props.name}
          options={props.options}
          {...props}
        />
      );
    case "editor":
      return <FormEditor {...props} data={props.value} name={props.name} />;
    case "date":
      return <FormDatePicker {...props} />;
    case "tree":
      return <TreeField name={props.name} options={props.options} {...props} />;
    case "file":
      return (
        <FileUploadField
          name={props.name}
          text={props.fileUploadText}
          {...props}
        />
      );
    case "lookup":
      return LookupComponent(props.type, rest);
    default:
      return <InputProvider name={props.name} {...props} />;
  }
};
export default FormField;
