'use client';

import { IFormSelectProps } from './FormSelect.types';
// import { useTranslate } from '@app/hooks';
import { OptionsProvider } from '../form-dropdown/OptionsProvider';
const FormSelect = (props: IFormSelectProps) => {
  const { isMulti, ...rest } = props;
  // const t = useTranslate('COMP_FORMSELECT');

  return (
    <OptionsProvider
      closeMenuOnSelect={isMulti ? false : true}
      // noOptionsMessage={() => t('noOptionsMessage')}
      isMulti={isMulti}
      {...rest}
    />
  );
};
export default FormSelect;
