import { IFormFieldProps } from '../app-form';

export interface IFormFileProps extends Omit<IFormFieldProps, 'className'> {
  multiple?: boolean;
  accept?: { [key: string]: string[] };
}
