"use client";

import { IFormSelectProps } from "./FormSelect.types";
import { OptionsProvider } from "../form-dropdown/OptionsProvider";
const FormSelect = (props: IFormSelectProps) => {
  const { isMulti, ...rest } = props;

  return (
    <OptionsProvider
      closeMenuOnSelect={isMulti ? false : true}
      noOptionsMessage={() => ""}
      isMulti={isMulti}
      {...rest}
    />
  );
};
export default FormSelect;
