import { ActionMeta, MultiValue, SingleValue } from 'react-select';
import { IFormFieldProps } from '../form-field/FormField.types';

export interface IFormCreatableSelectProps extends Omit<IFormFieldProps, 'type' | 'className'> {
  options?: Array<{ value: string; label: string }>;
  isMulti?: boolean;
  isValueNullable?: boolean;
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
      ) => void)
    | undefined;
}
