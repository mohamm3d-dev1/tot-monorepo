'use client';
import * as Yup from 'yup';

import { GDTO } from '@tot/core';
import { appRegx, FormFieldType, TotForm } from '@tot/ui';
import { GetComponentProps } from '@/helpers/types-utils';
import { ySanitizedString } from '@app/helpers/yup';

interface InformationFormProps {
  t: any;
  onSubmit: (values: any, formikHelpers: any) => void;
  form?: Partial<GetComponentProps<typeof TotForm>>;
  data: GDTO.IContactDTO | undefined;
}

export const InformationForm = ({ data, onSubmit, t, form }: InformationFormProps) => {
  const formFields: Array<FormFieldType> = [
    {
      name: 'name',
      label: t('name'),
      type: 'text',
      col: 6,
      maxLength: 25,
      borderColor: 'gray',
      fieldClassName: 'px-3 py-1 border-gray/50',
    },
    {
      name: 'phone',
      label: t('phone'),
      type: 'text',
      borderColor: 'gray',
      fieldClassName: 'px-3 py-1 border-gray/50',
      col: 6,
    },
  ];

  const initialValues = {
    name: data?.firstName,
    email: data?.emails?.at(0),
    phone: data?.phones?.at(0),
  };

  const validationSchema = Yup.object().shape({
    email: ySanitizedString(
      Yup.string().matches(appRegx.EmailFormat, t('invalidEmail')).required(t('requiredEmail')),
    ),
    name: ySanitizedString(
      Yup.string()
        .matches(/^[^\d]*$/, t('invalidName'))
        .required(t('requiredName')),
    ),
    phone: ySanitizedString(
      Yup.string().required(t('requiredPhone')).matches(appRegx.PhoneRegExp, t('invalidPhone')),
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
