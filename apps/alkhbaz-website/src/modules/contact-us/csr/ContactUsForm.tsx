'use client';

import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Button, TotForm, useSonnerToast } from '@tot/ui';

import { sendContactEmail } from '@/helpers/smtp';
import { useContactUsInputs } from './helper';

export const ContactUsForm = () => {
  const t = useTranslations('contactUs');
  const { formFields, validationSchema } = useContactUsInputs();
  const { toast } = useSonnerToast();

  const onSubmit = async (values: any) => {
    const res = await sendContactEmail(values);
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

  const FieldComponent = ({ children, isSubmitting }: { children: any; isSubmitting: boolean }) => {
    return (
      <>
        {children}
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
        email: '',
        phone: '',
        message: '',
      }}
      ActionComponent={() => <></>}
      validationSchema={validationSchema}
      FieldComponent={FieldComponent}
      className='bg-light w-full py-12 px-4 rounded-lg flex gap-3 md:gap-4 md:flex-col'
    />
  );
};
