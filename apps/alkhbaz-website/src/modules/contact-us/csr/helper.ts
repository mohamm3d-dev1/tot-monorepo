'use client';
import { ySanitizedString } from '@/helpers/yup';
import { Yup } from '@tot/core';
import { appRegx, FormFieldType, useIsMobile } from '@tot/ui';
import { useTranslations } from 'next-intl';

export const useContactUsInputs = () => {
  const t = useTranslations('contactUs');

  const isMobile = useIsMobile();

  const formFields: Array<FormFieldType> = [
    {
      name: 'firstName',
      label: t('firstName'),
      type: 'text',
      placeholder: t('enterFirstName'),
      col: isMobile ? 6 : 3,
      fieldClassName:
        'h-[48px] rounded-[12px] border border-gray/20 !bg-white px-2 py-3 text-black placeholder:text-sm focus:outline-none lg:px-4',
      borderColor: 'gray/20',
    },
    {
      name: 'lastName',
      label: t('lastName'),
      type: 'text',
      placeholder: t('enterLastName'),
      col: isMobile ? 6 : 3,
      fieldClassName:
        'h-[48px] rounded-[12px] border border-gray/20 !bg-white px-2 py-3 text-black placeholder:text-sm focus:outline-none lg:px-4',
      borderColor: 'gray/20',
    },
    {
      name: 'phone',
      label: t('phoneNumber'),
      type: 'text',
      col: isMobile ? 6 : 3,
      fieldClassName:
        'h-[48px] rounded-[12px] border border-gray/20 !bg-white px-2 py-3 text-black placeholder:text-sm focus:outline-none lg:px-4',
      placeholder: t('phonePlaceholder'),
      borderColor: 'gray/20',
    },
    {
      name: 'email',
      label: t('emailAddress'),
      type: 'email',
      placeholder: t('enterEmailAddress'),
      col: isMobile ? 6 : 3,
      fieldClassName:
        'h-[48px] rounded-[12px] border border-gray/20 !bg-white px-2 py-3 text-black placeholder:text-sm focus:outline-none lg:px-4',
      borderColor: 'gray/20',
    },

    {
      name: 'message',
      label: t('message'),
      type: 'textarea',
      fieldClassName:
        'h-[123px] rounded-[12px] border border-gray/20 !bg-white px-2 py-3 text-black placeholder:text-sm focus:outline-none lg:px-4',
      placeholder: t('typeMessage'),
    },
  ];

  const validationSchema = Yup.object().shape({
    firstName: ySanitizedString(Yup.string().required(t('requiredName'))),
    lastName: ySanitizedString(Yup.string().required(t('requiredName'))),
    email: ySanitizedString(
      Yup.string().matches(appRegx.EmailFormat, t('invalidEmail')).required(t('requiredEmail')),
    ),
    phone: ySanitizedString(
      Yup.string()
        .matches(/^01[0-2,5]{1}[0-9]{8}$/, t('invalidPhone'))
        .required(t('requiredPhone')),
    ),
    message: ySanitizedString(Yup.string().required(t('requiredMessage'))),
  });

  return {
    formFields,
    validationSchema,
  };
};
