'use client';

import * as Yup from 'yup';
import { Loader2 } from 'lucide-react';

import { appRegx, Button, FormFieldType, TotForm } from '@tot/ui';

import { GetComponentProps } from '@/helpers/types-utils';
import { ySanitizedString } from '@app/helpers/yup';

export interface SignupFormProps {
  onSubmit: (values: any, formikHelpers: any) => void;
  t: any;
  wrapperClassName?: string;
  form?: Partial<GetComponentProps<typeof TotForm>>;
}
export const SignupForm = ({ onSubmit, t, form, wrapperClassName }: SignupFormProps) => {
  const formFields: Array<FormFieldType> = [
    {
      name: 'firstName',
      label: t('fName'),
      type: 'text',
      fieldClassName: 'py-1 border-gray/25 px-2',
      borderColor: 'gray',
    },
    {
      name: 'lastName',
      label: t('lName'),
      type: 'text',
      fieldClassName: 'py-1 border-gray/25 px-2',
      borderColor: 'gray',
    },
    {
      name: 'email',
      label: t('email'),
      type: 'text',
      fieldClassName: 'py-1 border-gray/25 px-2',
      borderColor: 'gray',
    },
    {
      name: 'password',
      label: t('password'),
      type: 'password',
      fieldClassName: 'py-1 border-gray/25 px-2',
      borderColor: 'gray',
    },
    {
      name: 'confirmPassword',
      label: t('confirmPassword'),
      type: 'password',
      fieldClassName: 'py-1 border-gray/25 px-2',
      borderColor: 'gray',
    },
  ];

  const initialValues = {
    firstName: '',
    lastName: '',
    email: '',
    password: '',
    confirmPassword: '',
  };

  const nameRegex = /^[\p{Script=Arabic}\p{Script=Latin}\s'-]+$/u;

  const validationSchema = Yup.object().shape({
    firstName: ySanitizedString(
      Yup.string()
        .max(50, t('max50Chars'))
        .matches(nameRegex, t('invalidName'))
        .required(t('requiredFName')),
    ),
    lastName: ySanitizedString(
      Yup.string()
        .max(50, t('max50Chars'))
        .matches(nameRegex, t('invalidName'))
        .required(t('requiredLName')),
    ),
    email: ySanitizedString(
      Yup.string().matches(appRegx.EmailFormat, t('invalidEmail')).required(t('requiredEmail')),
    ),
    password: ySanitizedString(
      Yup.string()
        .required(t('requiredPassword'))
        .matches(appRegx.PasswordRegExp, t('passwordRegxMatch')),
    ),
    confirmPassword: ySanitizedString(
      Yup.string()
        .oneOf([Yup.ref('password'), ''], t('passwordsMustMatch'))
        .required(t('requiredConfirmPassword')),
    ),
  });

  const FieldComponent = ({ children, errors }: { children: any; errors: any }) => {
    return (
      <>
        {errors.errorSummary && (
          <small className='text-red-500 col-span-6 mb-2'>{errors.errorSummary?.toString()}</small>
        )}
        {children}
      </>
    );
  };

  return (
    <TotForm
      fields={formFields}
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
      className={`w-full ${wrapperClassName || ''}`}
      FieldComponent={FieldComponent}
      ActionComponent={({ isSubmitting }) => (
        <Button
          aria-label='signup'
          type='submit'
          className='bg-primary text-white rounded-lg py-3! col-span-6'
        >
          {isSubmitting ? <Loader2 className={'h-4 w-4 animate-spin'} /> : t('signup')}
        </Button>
      )}
      {...form}
    />
  );
};
