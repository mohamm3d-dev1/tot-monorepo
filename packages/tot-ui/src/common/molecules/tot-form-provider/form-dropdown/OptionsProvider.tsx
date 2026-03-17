import { IFormSelectProps } from '../form-select';
import { BaseSelectProvider } from './BaseSelectorProvider';
import { ObjectSelectProvider } from './ObjectSelectProvider';
import { StringArraySelectProvider } from './StringArraySelectProvider';
import { StringSelectProvider } from './StringSelectProvider';

const detectType = (option: any): string => {
  if (typeof option?.value === 'undefined') {
    if (typeof option === 'string') return 'array-of-string';
    else return 'undefined';
  } else if (option.value === null) {
    return 'null';
  } else if (typeof option.value === 'string') {
    return 'string';
  } else if (typeof option.value === 'number') {
    return 'number';
  } else if (typeof option.value === 'boolean') {
    return 'boolean';
  } else if (option.value instanceof Date) {
    return 'date';
  } else if (typeof option.value === 'object') {
    if (Array.isArray(option.value)) {
      return 'array';
    }
    return 'object';
  } else return 'unknown';
};

export const OptionsProvider = (props: IFormSelectProps) => {
  // Determine which provider to use based on options type

  if (Array.isArray(props.options)) {
    const expectedType = detectType(props.options?.at(0));
    if (
      props.options.some(opt => {
        const optType = detectType(opt);
        return optType !== expectedType && optType !== 'null' && optType !== 'undefined';
      })
    )
      throw Error('All options must be of the same type');
    else {
      if (props.options.length === 0) {
        return <BaseSelectProvider {...props} options={[]} />;
      }

      if (expectedType === 'array-of-string') {
        return <StringArraySelectProvider {...props} options={props.options as Array<string>} />;
      }

      if (expectedType === 'string') {
        return <StringSelectProvider {...props} options={props.options as Array<{ value: string; label: string }>} />;
      }

      if (expectedType === 'object') {
        return (
          <ObjectSelectProvider
            {...props}
            options={props.options as Array<{ value: { [key: string]: string }; label: string }>}
          />
        );
      }
    }
  }

  return <BaseSelectProvider {...props} options={[]} />;
};
