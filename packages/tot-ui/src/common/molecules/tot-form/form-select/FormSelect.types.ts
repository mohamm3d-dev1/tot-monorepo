import { ActionMeta, MultiValue, SingleValue } from 'react-select';
import { IFormFieldProps } from '../form-field/FormField.types';
import { FormikContextType } from 'formik';

export type IStringOption = { value: string; label: string; objectData?: any };
export type IObjectOption = { value: { [key: string]: any }; label: string; objectData?: any };
export type ISelectOption =
  | string // Case 1: option is a string, no label or objectData
  | IStringOption // Case 2: value is a string, label is a string
  | IObjectOption; // Case 3: value is an object, label is a string
export interface IFormSelectProps extends Omit<IFormFieldProps, 'type' | 'className'> {
  options?: Array<ISelectOption>;
  isMulti?: boolean;
  isLoading?: boolean;
  isClearable?: boolean;
  closeMenuOnSelect?: boolean;
  returnValueAsAnObject?: string;
  noOptionsMessage?: (obj: { inputValue: string }) => React.ReactNode;
  keyValues?: Array<string>;
  onCreateOption?: (inputValue: string) => any;
  isValueNullable?: boolean;
  isValueAlwaysArray?: boolean;
  onOptionsLoad?: (options: Array<ISelectOption>) => Array<ISelectOption> | undefined;
  onSelectChange?:
    | ((
        fieldName: string,
        newValue:
          | MultiValue<
              | {
                  value: string;
                  label: string;
                }
              | [
                  {
                    value: string;
                    label: string;
                  },
                ]
            >
          | SingleValue<
              | {
                  value: string;
                  label: string;
                }
              | [
                  {
                    value: string;
                    label: string;
                  },
                ]
            >,
        actionMeta: ActionMeta<
          | {
              value: string;
              label: string;
            }
          | [
              {
                value: string;
                label: string;
              },
            ]
        >,
        formikHelpers?: FormikContextType<unknown>,
      ) => void)
    | undefined;
}
