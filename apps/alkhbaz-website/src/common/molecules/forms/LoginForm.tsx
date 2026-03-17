'use client';

import * as Yup from 'yup';
import { Loader2 } from 'lucide-react';

import { appRegx, TotForm, FormFieldType, Button } from '@tot/ui';
import { GetComponentProps } from '@/helpers/types-utils';
import { ySanitizedString } from '@app/helpers/yup';

export interface LoginFormProps {
  onSubmit: (values: any, formikHelpers: any) => void;
  t: any;
  wrapperClassName?: string;
  form?: Partial<GetComponentProps<typeof TotForm>>;
}

export const LoginForm = ({ onSubmit, t, wrapperClassName, form }: LoginFormProps) => {
  const formFields: Array<FormFieldType> = [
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
  ];

  const initialValues = {
    email: '',
    password: '',
  };

  const validationSchema = Yup.object().shape({
    email: ySanitizedString(
      Yup.string().matches(appRegx.EmailFormat, t('invalidEmail')).required(t('requiredEmail')),
    ),
    password: ySanitizedString(Yup.string().required(t('requiredPassword'))),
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
          aria-label='login'
          type='submit'
          className='bg-primary text-white rounded-lg py-3! col-span-6'
        >
          {isSubmitting ? <Loader2 className={'h-4 w-4 animate-spin'} /> : t('login')}
        </Button>
      )}
      {...form}
    />
  );
};
