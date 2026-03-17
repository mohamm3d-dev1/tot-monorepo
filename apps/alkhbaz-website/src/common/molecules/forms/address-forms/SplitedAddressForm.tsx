'use client';

import React from 'react';
import * as Yup from 'yup';

import { AddressForm, IAddressFormProps } from './AddressForm';

export type ISplitAddressFormProps = IAddressFormProps & {
  splitCount?: number;
};
export const SplitedAddressForm = ({
  t,
  form,
  splitCount = 4,
  validationOverrides,
  ...rest
}: ISplitAddressFormProps) => {
  const FieldComponent = ({ children }: any) => {
    const child = React.Children.only(children.at(0));

    const fieldsArray = (child as any)?.props?.fields;

    const firstHalfFields = fieldsArray?.slice(0, splitCount);
    const secondHalfFields = fieldsArray?.slice(splitCount);

    const firstHalfChild = React.cloneElement(child as any, {
      ...(child as any)?.props,
      fields: firstHalfFields,
    });

    const secondHalfChild = React.cloneElement(child as any, {
      ...(child as any)?.props,
      fields: secondHalfFields,
    });

    return (
      <>
        <div className='flex flex-col w-full col-span-6'>
          <div className='bg-light p-6 rounded-sm mb-7 grid md:grid-cols-6 gap-2 grid-cols-1 [&>div]:max-sm:col-span-6!'>
            <h4 className='text-black font-bold pb-3 border-b mb-3 border-gray/20 col-span-6'>
              {t('personalInfo')}
            </h4>
            {firstHalfChild}
          </div>
          <div className='bg-light p-6 rounded-sm mb-7 grid md:grid-cols-6 gap-2 grid-cols-1 [&>div]:max-sm:col-span-6!'>
            <h4 className='text-black font-bold pb-3 border-b mb-3 border-gray/20 col-span-6'>
              {t('selectAddress')}
            </h4>
            {secondHalfChild}
          </div>
        </div>
      </>
    );
  };

  return (
    <div onClick={(e) => e.stopPropagation()}>
      <AddressForm
        {...rest}
        t={t}
        formId={rest?.formId}
        validationOverrides={{
          addressType: Yup.string(),
          ...validationOverrides,
        }}
        form={{
          ...form,
          FieldComponent: FieldComponent,
        }}
      />
    </div>
  );
};
