'use client';

import { ErrorMessage } from 'formik';
import * as Yup from 'yup';

import {
  appRegx,
  Checkbox,
  FormFieldType,
  Label,
  RadioGroup,
  RadioGroupItem,
  TotForm,
} from '@tot/ui';
import { GetComponentProps } from '@/helpers/types-utils';
import { GDTO } from '@tot/core';
import { ySanitizedString } from '@app/helpers/yup';

export interface IAddressFormProps {
  t: any;
  onSubmit: (values: any, formikHelpers: any) => Promise<any>;
  form?: Partial<
    Omit<
      GetComponentProps<typeof TotForm>,
      'fields' | 'formId' | 'initialValues' | 'validationSchema'
    >
  >;
  address?: GDTO.IMemberAddressDTO | undefined;
  locale: string;
  formId?: string;
  customFields?: Array<FormFieldType>;
  fieldOverrides?: Partial<Record<string, Partial<FormFieldType>>>;
  excludeFields?: string[];
  customInitialValues?: (address: GDTO.IMemberAddressDTO | undefined) => Record<string, any>;
  customValidationSchema?: Yup.ObjectSchema<any>;
  validationOverrides?: Record<string, any>;
}

export const AddressForm = ({
  onSubmit,
  t,
  address,
  form,
  locale,
  formId,
  customFields,
  fieldOverrides,
  excludeFields = [],
  customInitialValues,
  customValidationSchema,
  validationOverrides,
}: IAddressFormProps) => {
  const getDefaultFormFields = (): Array<FormFieldType> => [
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
      name: 'regionId',
      label: t('city'),
      type: 'text',
      borderColor: 'gray',
      col: 3,
      fieldClassName: 'px-3 py-1 border-black/10 rounded-lg',
    },
    {
      name: 'city',
      label: t('region'),
      type: 'text',
      borderColor: 'gray',
      col: 3,
      fieldClassName: 'px-3 py-1 border-black/10 rounded-lg',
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
  ];

  // Apply field overrides and exclusions
  const processFields = (fields: Array<FormFieldType>): Array<FormFieldType> => {
    // Filter out excluded fields
    let processedFields = fields.filter((field) => !excludeFields.includes(field.name));

    // Apply field overrides
    if (fieldOverrides) {
      processedFields = processedFields.map((field) => {
        if (fieldOverrides[field.name]) {
          return { ...field, ...fieldOverrides[field.name] };
        }
        return field;
      });
    }

    return processedFields;
  };

  // Use custom fields if provided, otherwise use default fields with processing
  const formFields = customFields ? customFields : processFields(getDefaultFormFields());

  // Default initial values
  const getDefaultInitialValues = () => ({
    id: address?.id ?? '',
    addressType: address?.addressType?.toString() ?? '',
    firstName: address?.firstName ?? '',
    lastName: address?.lastName ?? '',
    phone: address?.phone ?? '',
    email: address?.email ?? '',
    countryName: address?.countryName ?? 'Egypt',
    countryCode: address?.countryCode ?? 'EGY',
    postalCode: address?.postalCode ?? '00202',
    regionId: address?.regionId ?? '',
    city: address?.city ?? '',
    address: address?.address ?? '',
    building: address?.building ?? '',
    floor: address?.floor ?? '',
    flat: address?.flat ?? '',
    isDefault: address?.isDefault ?? false,
  });

  // Merge custom initial values with defaults
  const initialValues = customInitialValues
    ? { ...getDefaultInitialValues(), ...customInitialValues(address) }
    : getDefaultInitialValues();

  // Default validation schema
  const ignoreNumberRegex = /^(?!\s+$)[\p{Script=Arabic}\p{Script=Latin} ]+$/u;

  const getDefaultValidationSchema = () => {
    const defaultSchema = {
      addressType: ySanitizedString(Yup.string().min(1).required(t('requiredAddressType'))),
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
      regionId: ySanitizedString(
        Yup.string().matches(ignoreNumberRegex, t('numberError')).required(t('requiredRegion')),
      ),
      city: ySanitizedString(
        Yup.string().matches(ignoreNumberRegex, t('numberError')).required(t('requiredCity')),
      ),
      building: ySanitizedString(Yup.string().required(t('requiredBuildingNumber'))),
      floor: ySanitizedString(Yup.string().required(t('requiredFloorNumber'))),
      flat: ySanitizedString(Yup.string().required(t('requiredFlatNumber'))),
      address: ySanitizedString(Yup.string().required(t('requiredAddress'))),
      isDefault: Yup.boolean(),
    };

    // Remove validations for excluded fields
    excludeFields.forEach((fieldName) => {
      delete defaultSchema[fieldName as keyof typeof defaultSchema];
    });

    // Apply validation overrides
    if (validationOverrides) {
      Object.keys(validationOverrides).forEach((fieldName) => {
        defaultSchema[fieldName as keyof typeof defaultSchema] = validationOverrides[fieldName];
      });
    }

    return Yup.object().shape(defaultSchema);
  };

  // Use custom validation schema if provided, otherwise use default with overrides
  const validationSchema = customValidationSchema
    ? customValidationSchema
    : getDefaultValidationSchema();

  const FieldComponent = ({ touched, children, values, setFieldValue, errors }: any) => {
    return (
      <>
        <RadioGroup
          name='addressType'
          value={values?.addressType}
          onValueChange={(val) => setFieldValue('addressType', val)}
          className='grid grid-cols-2 col-span-6'
          dir={locale ? (locale === 'ar' ? 'rtl' : 'ltr') : 'ltr'}
        >
          <div className='flex items-center gap-2 mb-2'>
            <RadioGroupItem
              value='2'
              id='home'
              className='size-5 [&_svg]:fill-primary [&_svg]:size-3 border-gray/25 shadow-none  aria-checked:border-primary! text-primary! '
            />
            <Label htmlFor='home' className='cursor-pointer'>
              {t('home')}
            </Label>
          </div>
          <div className='flex items-center gap-2 mb-2'>
            <RadioGroupItem
              value='1'
              id='work'
              className='size-5 [&_svg]:fill-primary [&_svg]:size-3 border-gray/25 shadow-none  aria-checked:border-primary! text-primary! '
            />
            <Label htmlFor='work' className='cursor-pointer'>
              {t('work')}
            </Label>
          </div>
        </RadioGroup>
        {touched['addressType'] && errors['addressType'] && (
          <ErrorMessage
            name={'addressType'}
            component='small'
            className='text-red-500 col-span-6'
          />
        )}
        {children}
        <div className='flex items-center gap-4 col-span-6'>
          <Checkbox
            checked={values?.isDefault}
            name='isDefault'
            id='isDefault'
            className='size-5 border-gray-300 shadow-none data-[state=checked]:border-primary data-[state=checked]:bg-primary data-[state=checked]:[&_svg]:text-white!'
            onCheckedChange={(checked) => {
              setFieldValue('isDefault', checked);
            }}
          />
          <Label htmlFor='isDefault' className='flex'>
            {t('defaultAddress')}
          </Label>
        </div>
      </>
    );
  };

  return (
    <TotForm
      fields={formFields}
      formId={formId}
      initialValues={initialValues}
      validationSchema={validationSchema}
      FieldComponent={FieldComponent}
      onSubmit={onSubmit}
      className={`w-full gap-3`}
      key={`${address?.id}-${address?.regionId}-${address?.city}`} // Add more address properties to the key if needed
      {...form}
    />
  );
};
