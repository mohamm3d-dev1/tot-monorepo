import { useField } from 'formik';

import { Utils } from '../../../../utils';

import { BaseSelectProvider } from './BaseSelectorProvider';
import { IFormSelectProps, IObjectOption } from '../form-select';



export const ObjectSelectProvider = ({ keyValues, ...props }: IFormSelectProps) => {
  const { options, name } = props;
  const [field] = useField(name);

  const newOptions = options?.map(item => {
    if (keyValues && keyValues?.length > 0) {
      const filteredEntries = Object.entries((item as IObjectOption).value).filter(([key]) => keyValues?.includes(key));
      return {
        ...(item as IObjectOption),
        value: Object.fromEntries(filteredEntries),
      };
    }
    return item as IObjectOption;
  });

  let defaultValue = null;
  if ((props.isMulti && Array.isArray(field.value)) || props.isValueAlwaysArray) {
    defaultValue = newOptions?.filter(option => {
      if (
        field.value?.some((val: any) => {
          if (typeof val === 'object') {
            return Utils.areFamilyObject(option.value, val);
          } else {
            return JSON.stringify(option?.value).includes(val);
          }
        })
      ) {
        return true;
      }

      return false;
    });
  } else {
    defaultValue = newOptions?.find(option => {
      if (typeof field.value === 'object') {
        return Utils.areFamilyObject(option.value, field.value);
      } else {
        return JSON.stringify(option?.value).includes(field.value);
      }
    });
  }

  return <BaseSelectProvider {...props} options={newOptions} defaultValue={defaultValue} />;
};
