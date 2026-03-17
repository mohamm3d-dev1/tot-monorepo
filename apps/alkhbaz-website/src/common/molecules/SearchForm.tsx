'use client';

import * as Yup from 'yup';
import { useFormik } from 'formik';

import { Image } from '@tot/ui';
import { ySanitizedString } from '@app/helpers/yup';

interface SearchFormProps {
  input: {
    onSearch: (searchValue: string) => void;
    searchKeyword: string;
    placeholder?: string;
    className?: string;
    errorMessage: string;
  };
  formId?: string;
  icon?: {
    width?: number;
    height?: number;
    src: string;
  };
  wrapperClassName?: string;
}

export const SearchForm: React.FC<SearchFormProps> = ({
  input,
  icon,
  wrapperClassName,
  formId,
}) => {
  const validationSchema = Yup.object({
    [input.searchKeyword]: ySanitizedString(
      Yup.string().required(input.errorMessage || 'Search is required'),
    ),
  });

  const formik = useFormik({
    initialValues: {
      [input.searchKeyword]: '',
    },
    validationSchema: validationSchema,
    onSubmit: (values) => {
      input.onSearch(values[input.searchKeyword]);
    },
  });

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      formik.handleSubmit();
    }
  };

  return (
    <form onSubmit={formik.handleSubmit} className='w-full' id={formId}>
      <div
        className={`w-full flex items-center gap-3 py-3 px-3 rounded-md border-primary/80 border-[0.5px] ${wrapperClassName}`}
      >
        {icon && (
          <Image
            width={icon?.width || 24}
            height={icon?.height || 24}
            src={icon?.src}
            alt={'Search'}
          />
        )}
        <input
          type='text'
          name={input.searchKeyword}
          className={`w-full outline-none h-full bg-transparent ${input.className}`}
          placeholder={input.placeholder}
          value={formik.values[input.searchKeyword]}
          onChange={formik.handleChange}
          onBlur={formik.handleBlur}
          onKeyDown={handleKeyDown}
        />
      </div>

      {formik.touched[input.searchKeyword] && formik.errors[input.searchKeyword] && (
        <div className='text-red-500 text-sm mt-1 ml-1'>{formik.errors[input.searchKeyword]}</div>
      )}
    </form>
  );
};
