'use client';

import React from 'react';
import { X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Button, GrowSpinner } from '@tot/ui';
import { Modal } from '@/common';
import { CareerForm, ICareerFormProps } from './CareerForm';
type IProps = ICareerFormProps & {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};
export const CareerFormModal = ({ open, setOpen, form, onSubmit }: IProps) => {
  const t = useTranslations('careers');
  const locale = useLocale();
  const handleClose = () => setOpen(false);
  return (
    <Modal
      open={open}
      onOpenChange={setOpen}
      header={{
        className: 'flex justify-between items-center w-full',

        content: (
          <React.Fragment>
            <div />
            <X className='w-6 h-6 cursor-pointer ' onClick={handleClose} />
          </React.Fragment>
        ),
        wrapperClassName: 'border-b border-gray-200',
      }}
      content={{
        content: (
          <CareerForm
            onSubmit={onSubmit}
            t={t}
            locale={locale}
            form={{
              ...form,
              ActionComponent: ({ isSubmitting, children }) => (
                <div className='flex justify-center mt-6 gap-2 w-full col-span-6'>
                  <Button
                    aria-label='submit'
                    type='submit'
                    disabled={isSubmitting}
                    className='w-full md:w-fit md:min-w-[227px] md:px-[94px] h-auto py-2 text-md rounded-lg bg-primary text-white hover:bg-primary/80 flex justify-center'
                  >
                    {isSubmitting ? <GrowSpinner className='bg-white' /> : <>{t('send')}</>}
                  </Button>
                  <Button
                    aria-label='Cancel'
                    type='button'
                    variant='outline'
                    onClick={() => setOpen(false)}
                    className='w-full md:w-fit md:min-w-[227px] md:px-[94px] h-auto py-2 text-md border border-primary text-primary rounded-lg hover:bg-white hover:text-primary flex justify-center'
                  >
                    {t('cancel')}
                  </Button>
                </div>
              ),
            }}
          />
        ),
        wrapperClassName: 'border-gray/25 rounded-2xl p-0 !max-w-[675px] w-full',
        className: 'p-0 !min-h-[500px] !max-h-[500px]',
      }}
      style={{ borderRadius: '16px', padding: '32px 12px 32px 24px' }}
    />
  );
};
