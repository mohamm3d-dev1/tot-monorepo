import Select from 'react-select';
import CreatableSelect from 'react-select/creatable';
import { IFormSelectProps, IObjectOption, IStringOption } from '../form-select';

export const SelectProvider = (props: IFormSelectProps) => {
  const { options, readOnly, ...rest } = props;

  const newOptions = options as Array<IStringOption> | Array<IObjectOption> | undefined;
  const getOptionValue = (option: IStringOption | IObjectOption) =>
    typeof option?.value === 'string' ? option?.value : JSON.stringify(option?.value);

  return props.isCreatable ? (
    <CreatableSelect
      {...rest}
      isDisabled={readOnly}
      options={newOptions}
      classNamePrefix="tot-select"
      getOptionValue={getOptionValue}
      styles={{
        menu: base => ({
          ...base,
          zIndex: 1000,
        }),
      }}
    />
  ) : (
    <Select
      {...rest}
      isDisabled={readOnly}
      options={newOptions}
      classNamePrefix="tot-select"
      getOptionValue={getOptionValue}
      styles={{
        menu: base => ({
          ...base,
          zIndex: 1000,
        }),
      }}
    />
  );
};
