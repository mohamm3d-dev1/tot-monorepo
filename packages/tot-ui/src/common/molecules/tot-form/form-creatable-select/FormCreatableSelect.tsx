"use client";

// import { useTranslate } from '@app/hooks';

import { OptionsProvider } from "../form-dropdown/OptionsProvider";
import { IFormSelectProps } from "../form-select";
export const FormCreatableSelect = (
  props: IFormSelectProps & { languageCode?: string }
) => {
  // const t = useTranslate('COMP_FORMSELECT');

  return (
    <OptionsProvider
      closeMenuOnSelect={props.isMulti ? false : true}
      noOptionsMessage={() => "noOptionsMessage"}
      isCreatable
      {...props}
    />
  );
};
