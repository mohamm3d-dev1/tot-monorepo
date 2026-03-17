import Select from 'react-select';
import CreatableSelect from 'react-select/creatable';
import { IFormSelectProps, IObjectOption, IStringOption } from '../form-select';

export const SelectProvider = (props: IFormSelectProps) => {
  const { options, readOnly, ...rest } = props;

  const newOptions = options as Array<IStringOption> | Array<IObjectOption> | undefined;
  const getOptionValue = (option: IStringOption | IObjectOption) =>
    typeof option?.value === 'string' ? option?.value : JSON.stringify(option?.value);

  return props.isLoading ? (
    <Select placeholder={props.placeholder} isLoading={props.isLoading} classNamePrefix="tot-select" />
  ) : props.isCreatable ? (
    <CreatableSelect {...rest} isDisabled={readOnly} options={newOptions} getOptionValue={getOptionValue} />
  ) : (
    <Select
      {...rest}
      isDisabled={readOnly}
      options={newOptions}
      getOptionValue={getOptionValue}
      classNames={{
        control: () => 'dark:border-light-100 dark:bg-light-100 dark:hover:border-neutral-500',
        menu: () => 'dark:border-light-100 dark:bg-light-100',
        option: state =>
          state.isSelected
            ? '!bg-primary !text-white'
            : 'dark:bg-light-100 dark:text-neutral-200 dark:hover:bg-neutral-800',
        singleValue: () => 'dark:text-neutral-200',
      }}
    />
  );
};
