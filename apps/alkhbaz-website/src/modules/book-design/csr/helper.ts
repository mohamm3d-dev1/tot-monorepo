'use client';
import { useLocale, useTranslations } from 'next-intl';

import { Yup } from '@tot/core';
import { useEgyptAddress } from '@/helpers';
import { ySanitizedString } from '@/helpers/yup';
import { appRegx, FormFieldType, useIsMobile } from '@tot/ui';

export const useBookDesignInputs = () => {
  const t = useTranslations('bookDesign');
  const locale = useLocale();
  const { districtOptions, regionOptions, setSelectedRegion } = useEgyptAddress({
    locale,
    cityValueId: false,
  });

  const isMobile = useIsMobile();

  const formFields: Array<FormFieldType> = [
    {
      name: 'firstName',
      label: t('firstName'),
      type: 'text',
      col: isMobile ? 6 : 3,
      fieldClassName:
        'h-[48px] rounded-[12px] border border-gray/20 !bg-white px-2 py-3 text-black placeholder:text-sm focus:outline-none lg:px-4',
      borderColor: 'gray/20',
    },
    {
      name: 'lastName',
      label: t('lastName'),
      type: 'text',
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
      borderColor: 'gray/20',
    },
    {
      name: 'type',
      label: t('TypeOfOccasion'),
      type: 'select',
      col: isMobile ? 6 : 3,
      fieldClassName: 'border-black/10',
      borderColor: 'gray/20',
      options: [
        {
          label: t('Birthday'),
          value: t('Birthday'),
        },
        {
          label: t('Anniversary'),
          value: t('Anniversary'),
        },
        {
          label: t('Graduation'),
          value: t('Graduation'),
        },
        {
          label: t('Marriage'),
          value: t('Marriage'),
        },
        {
          label: t('Engagement'),
          value: t('Engagement'),
        },
        {
          label: t('Party'),
          value: t('Party'),
        },
        {
          label: t('Other'),
          value: t('Other'),
        },
      ],
    },
    {
      name: 'region',
      label: t('region'),
      type: 'select',
      borderColor: 'gray',
      col: 3,
      fieldClassName: 'border-black/10',
      options: regionOptions,
      onSelectChange: (fieldName: string, newValue: any) => {
        setSelectedRegion(newValue.value.id);
      },
    },
    {
      name: 'city',
      label: t('city'),
      type: 'select',
      borderColor: 'gray',
      col: 3,
      fieldClassName: 'border-black/10',
      options: districtOptions,
    },
    {
      name: 'building',
      label: t('building'),
      type: 'text',
      col: 2,
      borderColor: 'gray',
      fieldClassName: 'px-3 py-1 border-black/10 rounded-lg',
    },
    {
      name: 'floor',
      label: t('floor'),
      type: 'text',
      borderColor: 'gray',
      col: 2,
      fieldClassName: 'px-3 py-1 border-black/10 rounded-lg',
    },
    {
      name: 'flat',
      label: t('flat'),
      type: 'text',
      borderColor: 'gray',
      col: 2,
      fieldClassName: 'px-3 py-1 border-black/10 rounded-lg',
    },
    {
      name: 'address',
      label: t('address'),
      type: 'textarea',
      rows: 4,
      borderColor: 'gray',
      fieldClassName: 'px-3 py-1 border-black/10 rounded-lg bg-white',
    },
    {
      name: 'size',
      label: t('size'),
      type: 'text',
      rows: 6,
      borderColor: 'gray',
      fieldClassName: 'px-3 py-1 border-black/10 rounded-lg bg-white',
    },
    {
      name: 'details',
      label: t('details'),
      type: 'textarea',
      rows: 6,
      borderColor: 'gray',
      fieldClassName: 'px-3 py-1 border-black/10 rounded-lg bg-white',
    },
  ];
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
    phone: ySanitizedString(
      Yup.string().required(t('requiredPhone')).matches(appRegx.PhoneRegExp, t('invalidPhone')),
    ),
    city: ySanitizedString(Yup.string().required(t('requiredCity'))),
    type: ySanitizedString(Yup.string().required(t('requiredType'))),
    building: ySanitizedString(Yup.string().required(t('requiredBuildingNumber'))),
    floor: ySanitizedString(Yup.string().required(t('requiredFloorNumber'))),
    flat: ySanitizedString(Yup.string().required(t('requiredFlatNumber'))),
    address: ySanitizedString(Yup.string().required(t('requiredAddress'))),
    date: ySanitizedString(Yup.string().required(t('requiredDate'))),
    time: ySanitizedString(Yup.string().required(t('requiredTime'))),
    size: ySanitizedString(Yup.string().required(t('requiredSize'))),
    details: ySanitizedString(Yup.string().required(t('requiredDetails'))),
    image: Yup.mixed().nullable(),
  });

  return {
    formFields,
    validationSchema,
  };
};
