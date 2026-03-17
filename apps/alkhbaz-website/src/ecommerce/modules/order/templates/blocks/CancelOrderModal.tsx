'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';

import { GDTO } from '@tot/core';
import { Button } from '@tot/ui';
import { Modal } from '@/common';

export type CancelOrderModalProps = {
  order: GDTO.ICustomerOrderDTO | undefined;
  onDeleteOrder: (order: GDTO.ICustomerOrderDTO) => Promise<void>;
  blocks?: {
    modalProps?: React.ComponentProps<typeof Modal>;
    triggerButtonProps?: Omit<React.ComponentProps<typeof Button>, 'children'> & {
      children?: React.ReactNode;
    };
    submitButtonModalProps?: Omit<React.ComponentProps<typeof Button>, 'children'> & {
      children?: React.ReactNode;
    };
    cancelButtonModalProps?: Omit<React.ComponentProps<typeof Button>, 'children'> & {
      children?: React.ReactNode;
    };
  };
};

export const CancelOrderModal = ({ order, blocks, onDeleteOrder }: CancelOrderModalProps) => {
  const t = useTranslations('profile');
  const [open, setOpen] = useState(false);
  const locale = useLocale();

  return (
    <Modal
      open={open}
      onOpenChange={setOpen}
      trigger={{
        content: (
          <Button
            aria-label='cancel order'
            variant='ghost'
            className='w-full p-0 text-danger text-md font-medium underline cursor-pointer'
            {...blocks?.triggerButtonProps}
          >
            {blocks?.triggerButtonProps?.children ?? t('cancelOrder')}
          </Button>
        ),
      }}
      header={{
        content: t('cancelOrder'),
        className: 'text-center w-full',
        wrapperClassName: 'justify-center',
      }}
      content={{
        wrapperClassName: ` border-0 ${locale === 'ar' ? 'rtl' : 'ltr'}`,
        className: 'flex flex-col items-center text-center gap-4 min-h-fit!',
        content: (
          <>
            <p className='text-gray'>{t('cancelOrderText')}</p>
            <div className='flex flex-col sm:flex-row w-full gap-6 pt-4'>
              <Button
                aria-label={t('confirmCancel')}
                className='w-full h-auto py-2 text-md rounded-full bg-primary text-white'
                variant='default'
                onClick={() => {
                  if (order) {
                    onDeleteOrder(order);
                  }
                  setOpen(false);
                }}
                radius='lg'
                {...blocks?.submitButtonModalProps}
              >
                {blocks?.submitButtonModalProps?.children ?? t('confirmCancel')}
              </Button>

              <Button
                aria-label={t('keepOrder')}
                variant='outline'
                radius='lg'
                className='w-full h-auto py-2 text-md border border-primary text-primary rounded-full hover:bg-white hover:text-primary'
                onClick={() => setOpen(false)}
                {...blocks?.cancelButtonModalProps}
              >
                {blocks?.cancelButtonModalProps?.children ?? t('keepOrder')}
              </Button>
            </div>
          </>
        ),
      }}
      {...blocks?.modalProps}
    />
  );
};
