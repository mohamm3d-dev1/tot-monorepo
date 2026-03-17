import { useField } from 'formik';
import { BaseSelectProvider } from './BaseSelectorProvider';
import { IFormSelectProps } from '../form-select';

export const StringArraySelectProvider = (props: IFormSelectProps) => {
  const [field] = useField(props.name);

  const newOptions = props?.options?.map(item => ({
    label: item as string,
    value: item as string,
  }));

  let defaultValue = null;
  if ((props.isMulti && Array.isArray(field.value)) || props.isValueAlwaysArray) {
    defaultValue = newOptions?.filter(option => field.value?.includes(option?.value)) || [];
  } else {
    defaultValue = newOptions?.find(option => option.value === field.value);
  }

  return <BaseSelectProvider {...props} options={newOptions} defaultValue={defaultValue} />;
};
