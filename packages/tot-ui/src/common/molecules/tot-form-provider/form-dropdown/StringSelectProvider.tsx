import { useField } from 'formik';
import { BaseSelectProvider } from './BaseSelectorProvider';
import { IFormSelectProps, IStringOption } from '../form-select';

export const StringSelectProvider = (props: IFormSelectProps) => {
  const [field] = useField(props?.name);
  let defaultValue = null;

  if ((props?.isMulti && Array.isArray(field.value)) || props?.isValueAlwaysArray) {
    defaultValue =
      props?.options?.filter(option =>
        field.value?.some((val: any) => {
          if (typeof val === 'object') {
            return JSON.stringify(val).includes((option as IStringOption)?.value);
          }
          return val === (option as IStringOption)?.value;
        }),
      ) || [];
  } else {
    defaultValue = props.options?.find(option => {
      if (typeof field.value === 'object') {
        return JSON.stringify(field.value).includes((option as IStringOption)?.value);
      }
      return field.value === (option as IStringOption)?.value;
    });
  }

  return <BaseSelectProvider {...props} options={props.options} defaultValue={defaultValue} />;
};
