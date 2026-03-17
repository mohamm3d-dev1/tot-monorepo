import React from 'react';
import { useField, useFormikContext } from 'formik';
import _ from 'lodash';

import { Utils } from '../../../../utils';

import { SelectProvider } from './SelectProvider';
import { IFormSelectProps } from '../form-select';

export const BaseSelectProvider = ({
  name,
  options,
  isMulti,
  isCreatable,
  isLoading,
  placeholder,
  noOptionsMessage,
  closeMenuOnSelect,
  defaultValue,
  onCreateOption,
  returnValueAsAnObject,
  isValueAlwaysArray,
  onSelectChange,
  type,
  ...props
}: IFormSelectProps) => {
  const [field, meta, helpers] = useField(name);
  const formContext = useFormikContext();
  const handleChange = (selected: any, meta: any) => {
    if (meta.action === 'create-option') {
      let newOption = null;
      if (onCreateOption) {
        newOption = onCreateOption(meta.option);
      } else if (returnValueAsAnObject) {
        newOption = {
          label: meta.option.label,
          value: { [returnValueAsAnObject]: meta.option.value },
        };
      }
      if (newOption) {
        if (isMulti) {
          selected.pop();
          selected.push(newOption);
        } else selected = newOption;
      } else {
        if (isMulti) selected.pop();
        else {
          selected = null;
          meta.option.label = '';
          meta.option.value = null;
        }
      }
    }

    const handleChangeProp = (newVal: any) => {
      if (onSelectChange) {
        onSelectChange(field.name, selected, meta, formContext);
      }
    };

    const handleSetValue = (newVal: any) => {
      let originalValues = field.value;
      const newValues = Array.isArray(newVal) ? newVal : [newVal];

      if (Array.isArray(originalValues)) {
        if (meta.removedValue || meta.removedValues) {
          if (meta.removedValue)
            originalValues = originalValues.filter(
              (item: any) => !Utils.areFamilyObject(meta.removedValue.value, item),
            );
          else
            originalValues = originalValues.filter(
              (item: any) => !meta.removedValues.some((ritem: any) => Utils.areFamilyObject(ritem.value, item)),
            );
          helpers.setValue(originalValues);
        } else {
          if (meta.action === 'create-option')
            helpers.setValue(_.uniqWith([...originalValues, ...newValues], Utils.areFamilyObject));
          else helpers.setValue(newVal);
        }
      } else helpers.setValue(newVal);
    };

    if (isMulti) {
      const newValues = selected?.map((x: any) => x?.value);
      handleSetValue(newValues);
      handleChangeProp(newValues);
    } else if (selected?.value) {
      handleSetValue(isValueAlwaysArray ? [selected.value] : selected.value);
      handleChangeProp(isValueAlwaysArray ? [selected.value] : selected.value);
    } else {
      handleSetValue(null);
      handleChangeProp(null);
    }
  };
  const { value, onChange, ...rest } = props;

  return (
    <SelectProvider
      name={name}
      isCreatable={isCreatable}
      isLoading={isLoading}
      onChange={handleChange}
      defaultValue={defaultValue}
      placeholder={placeholder}
      noOptionsMessage={noOptionsMessage}
      closeMenuOnSelect={isMulti ? false : closeMenuOnSelect}
      isMulti={isMulti}
      onBlur={field.onBlur}
      options={options}
      {...rest}
    />
  );
};
