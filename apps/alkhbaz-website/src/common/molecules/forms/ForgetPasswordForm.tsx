'use client';
import * as Yup from 'yup';

import { appRegx, Button, FormFieldType, TotForm } from '@tot/ui';
import { GetComponentProps } from '@/helpers/types-utils';
import { ySanitizedString } from '@app/helpers/yup';
import { Loader2 } from 'lucide-react';

interface ForgetPasswordFormProps {
  t: any;
  onSubmit: (values: any, formikHelpers: any) => void;
  form?: Partial<GetComponentProps<typeof TotForm>>;
}

export const ForgetPasswordForm = ({ onSubmit, t, form }: ForgetPasswordFormProps) => {
  const formFields: Array<FormFieldType> = [
    {
      name: 'newPassword',
      label: t('newPassword'),
      type: 'password',
      borderColor: 'gray',
      fieldClassName: 'px-3 py-1 border-gray/50',
    },
    {
      name: 'confirmPassword',
      label: t('confirmPassword'),
      type: 'password',
      borderColor: 'gray',
      fieldClassName: 'px-3 py-1 border-gray/50',
    },
  ];
  const initialValues = {
    newPassword: '',
    confirmPassword: '',
  };
  const validationSchema = Yup.object().shape({
    newPassword: ySanitizedString(
      Yup.string()
        .matches(appRegx.PasswordRegExp, t('passwordInvalid'))
        .required(t('requiredNewPassword')),
    ),
    confirmPassword: ySanitizedString(
      Yup.string()
        .oneOf([Yup.ref('newPassword')], t('passwordNotMatch'))
        .required(t('requiredConfirmPassword')),
    ),
  });

  return (
    <TotForm
      fields={formFields}
      initialValues={initialValues}
      validationSchema={validationSchema}
      onSubmit={onSubmit}
      className={`w-full`}
      ActionComponent={({ isSubmitting }) => (
        <Button
          aria-label='forgetPassword'
          type='submit'
          className='bg-primary text-white rounded-lg py-4! col-span-6'
        >
          {isSubmitting ? <Loader2 className={'h-4 w-4 animate-spin'} /> : t('forgetPassword')}
        </Button>
      )}
      {...form}
    />
  );
};
