'use client';

import * as Yup from 'yup';
import { appRegx, FormFieldType, TotForm } from '@tot/ui';
import { GetComponentProps } from '@/helpers/types-utils';
import { ySanitizedString } from '@app/helpers/yup';

export interface ICareerFormProps {
  t: any;
  onSubmit: (values: any, formikHelpers: any) => Promise<any>;
  form?: Partial<GetComponentProps<typeof TotForm>>;
  locale: string;
  formId?: string;
}
export const CareerForm = ({ onSubmit, t, form, formId }: ICareerFormProps) => {
  const formFields: Array<FormFieldType> = [
    {
      name: 'firstName',
      label: t('firstName'),
      type: 'text',
      maxLength: 16,
      col: 3,
      borderColor: 'gray',
      fieldClassName: 'px-3 py-1 border-black/10 rounded-lg',
    },
    {
      name: 'lastName',
      label: t('lastName'),
      type: 'text',
      maxLength: 16,
      col: 3,
      borderColor: 'gray',
      fieldClassName: 'px-3 py-1 border-black/10 rounded-lg',
    },
    {
      name: 'email',
      label: t('email'),
      type: 'email',
      borderColor: 'gray',
      col: 3,
      fieldClassName: 'px-3 py-1 border-black/10 rounded-lg',
    },
    {
      name: 'phone',
      label: t('phone'),
      type: 'text',
      borderColor: 'gray',
      col: 3,
      fieldClassName: 'px-3 py-1 border-black/10 rounded-lg',
    },
    {
      name: 'upload',
      label: t('cvlabel'),
      type: 'file',
      borderColor: 'gray',
      col: 6,
      fieldClassName: 'px-3 py-1 border-black/10 rounded-lg',
      text: t('upload'),
    },
  ];

  const initialValues = {
    id: '',
    firstName: '',
    lastName: '',
    phone: '',
    email: '',
    upload: '',
  };

  const ignoreNumberRegex = /^(?!\s+$)[\p{Script=Arabic}\p{Script=Latin} ]+$/u;

  const validationSchema = Yup.object().shape({
    firstName: ySanitizedString(
      Yup.string()
        .matches(ignoreNumberRegex, t('numberError'))
        .min(3)
        .max(128)
        .required(t('requiredFirstName')),
    ),
    lastName: ySanitizedString(
      Yup.string()
        .matches(ignoreNumberRegex, t('numberError'))
        .min(3)
        .max(128)
        .required(t('requiredLastName')),
    ),
    email: ySanitizedString(Yup.string().email(t('invalidEmail')).required(t('requiredEmail'))),
    phone: ySanitizedString(
      Yup.string().required(t('requiredPhone')).matches(appRegx.PhoneRegExp, t('invalidPhone')),
    ),
  });

  const FieldComponent = ({ children }: any) => {
    return <>{children}</>;
  };

  return (
    <TotForm
      fields={formFields}
      formId={formId}
      initialValues={initialValues}
      validationSchema={validationSchema}
      FieldComponent={FieldComponent}
      onSubmit={(values, formikHelpers) => onSubmit(values, formikHelpers)}
      className={`w-full gap-3 [&>div]:max-sm:col-span-6!`}
      {...form}
    />
  );
};
