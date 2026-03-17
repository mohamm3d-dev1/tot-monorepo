import { IFormFieldProps } from "../../../form-field";

export interface IFormFileProps extends Omit<IFormFieldProps, "className"> {
  multiple?: boolean;
  accept?: { [key: string]: string[] };
}
