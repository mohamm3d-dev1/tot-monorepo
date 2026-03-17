'use client';

import React from 'react';
import { Field } from 'formik';
import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button, TotForm, useSonnerToast } from '@tot/ui';
import { sendBookCatering } from '@/helpers/smtp';

import { useBookCateringInputs } from './helper';

export const BookCateringForm = () => {
  const t = useTranslations('bookCatering');
  const { formFields, validationSchema } = useBookCateringInputs();
  const { toast } = useSonnerToast();

  const onSubmit = async (values: any) => {
    const { region } = values;

    const res = await sendBookCatering({
      ...values,
      region: region?.name,
    });
    if (res) {
      toast({
        variant: 'success',
        title: t('emailSentSuccess'),
      });
    } else {
      toast({
        variant: 'error',
        title: t('emailSentError'),
      });
    }
  };

  const FieldComponent = ({
    children,
    isSubmitting,
    errors,
  }: {
    children: any;
    isSubmitting: boolean;
    errors: any;
  }) => {
    const child = React.Children.only(children.at(0));

    const fieldsArray = (child as any)?.props?.fields;
    const personalDetailsFields = fieldsArray?.slice(0, 3);
    const eventLocationFields = fieldsArray?.slice(3, 9);
    const bookDetailsFields = fieldsArray?.slice(9);

    const personalDetails = React.cloneElement(child as any, {
      ...(child as any)?.props,
      fields: personalDetailsFields,
    });

    const eventLocation = React.cloneElement(child as any, {
      ...(child as any)?.props,
      fields: eventLocationFields,
    });

    const bookDetails = React.cloneElement(child as any, {
      ...(child as any)?.props,
      fields: bookDetailsFields,
    });

    return (
      <>
        <>
          <p className='pb-3 text-primary border-gray/20 font-bold border-b col-span-6'>
            {t('personalDetails')}
          </p>
          {personalDetails}
        </>
        <>
          <p className='pb-3 text-primary border-gray/20 font-bold border-b col-span-6'>
            {t('eventLocation')}
          </p>
          {eventLocation}
        </>
        <>
          <p className='pb-3 text-primary border-gray/20 font-bold border-b col-span-6'>
            {t('eventDate')}
          </p>
          <div className='col-span-6 grid grid-cols-6 gap-3'>
            <div className='col-span-3'>
              <label className='block text-sm text-gray-600 mb-1'>
                {t('date')} <span className='text-danger'>*</span>
              </label>
              <Field name='date'>
                {({ field }: any) => (
                  <input
                    {...field}
                    type='date'
                    className='h-12 rounded-xl border border-gray/20 bg-white! px-2 py-3 w-full'
                  />
                )}
              </Field>
              <p className='text-danger'>{errors['time']}</p>
            </div>
            <div className='col-span-3'>
              <label className='block text-sm text-gray-600 mb-1'>
                {t('time')} <span className='text-danger'>*</span>
              </label>
              <Field name='time'>
                {({ field }: any) => (
                  <input
                    {...field}
                    type='time'
                    className='h-12 rounded-xl border border-gray/20 bg-white! px-2 py-3 w-full'
                  />
                )}
              </Field>
              <p className='text-danger'>{errors['time']}</p>
            </div>
          </div>
        </>

        <>
          <p className='pb-3 text-primary border-gray/20 font-bold border-b col-span-6'>
            {t('bookDetails')}
          </p>
          {bookDetails}
        </>

        <div className='col-span-6 flex justify-center items-center w-full pt-8 border border-x-0 border-b-0 border-t-gray-300 '>
          <Button
            variant={'default'}
            type='submit'
            aria-label={t('send')}
            className='bg-primary w-[200px] h-10 hover:bg-primary/80 px-6 transition-all font-bold text-xs lg:text-base rounded-lg text-white disabled:bg-primary/20! disabled:text-white! disabled:opacity-50'
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <Loader2 className='size-4 animate-spin' />
            ) : (
              <p className='leading-[150%] font-bold text-base'>{t('send')}</p>
            )}
          </Button>
        </div>
      </>
    );
  };

  return (
    <TotForm
      fields={formFields}
      onSubmit={onSubmit}
      initialValues={{
        firstName: '',
        lastName: '',
        phone: '',
        region: { id: '', name: '' },
        city: '',
        building: '',
        floor: '',
        flat: '',
        date: '',
        time: '',
        address: '',
        notes: '',
        details: '',
      }}
      ActionComponent={() => <></>}
      validationSchema={validationSchema}
      FieldComponent={FieldComponent}
      className='bg-light w-full py-12 px-4 rounded-lg flex gap-3 md:gap-4 md:flex-col'
    />
  );
};
