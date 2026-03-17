'use client';
import * as Yup from 'yup';

import { appRegx, FormFieldType, TotForm } from '@tot/ui';
import { GetComponentProps } from '@/helpers/types-utils';
import { ySanitizedString } from '@app/helpers/yup';

interface changePasswordFormProps {
  t: any;
  onSubmit: (values: any, formikHelpers: any) => void;
  form?: Partial<GetComponentProps<typeof TotForm>>;
}

export const ChangePasswordForm = ({ onSubmit, t, form }: changePasswordFormProps) => {
  const formFields: Array<FormFieldType> = [
    {
      name: 'currentPassword',
      label: t('currentPassword'),
      type: 'password',
      borderColor: 'gray',
      fieldClassName: 'px-3 py-1 border-gray/50',
    },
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
    currentPassword: '',
    newPassword: '',
    confirmPassword: '',
  };
  const validationSchema = Yup.object().shape({
    currentPassword: ySanitizedString(
      Yup.string()
        .matches(appRegx.PasswordRegExp, t('passwordInvalid'))
        .required(t('requiredCurrentPassword')),
    ),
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
      {...form}
    />
  );
};
