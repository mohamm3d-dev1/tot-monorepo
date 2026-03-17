'use client';

import React from 'react';
import { Plus, SquarePen, UserPen, X } from 'lucide-react';
import { Button, GrowSpinner } from '@tot/ui';
import { AddressForm, Modal } from '@/common';
import { IAddressFormProps } from '@/common/molecules/forms';

export type IAddressModalProps = IAddressFormProps & {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  setAddressData?: React.Dispatch<React.SetStateAction<any>>;
  addressData?: any;
};
export const AddressModal = ({
  locale,
  onSubmit,
  setAddressData,
  open,
  t,
  addressData,
  address,
  setOpen,
  form,
  ...rest
}: IAddressModalProps) => {
  const handleClose = () => {
    setOpen(false);
  };

  return (
    <React.Fragment>
      <div className='flex justify-start text-primary items-center gap-1 '>
        {!address && <Plus className='w-6 h-6' />}
        <Button
          aria-label='add-new-address'
          className='underline underline-offset-4 px-2 text-md'
          variant='ghost'
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            setOpen(true);
            if (address?.id) {
              setAddressData?.(address);
            }
          }}
        >
          {address?.id ? <SquarePen className='w-6 h-6' /> : t('addNewAddress')}
        </Button>
      </div>

      <Modal
        key={open ? 'open' : 'closed'}
        open={open}
        onOpenChange={setOpen}
        header={{
          className: 'flex justify-between items-center w-full',

          content: (
            <React.Fragment>
              <div className='flex items-center gap-2'>
                <UserPen className='w-6 h-6 text-primary ' />
                <p className='text-[1rem] md:text-[1.125rem]'>
                  {address ? t('editAddressForm') : t('addAddressForm')}
                </p>
              </div>
              <X
                className='w-6 h-6 cursor-pointer'
                onClick={(e) => {
                  e.stopPropagation();
                  e.preventDefault();
                  handleClose();
                }}
              />
            </React.Fragment>
          ),
          wrapperClassName: 'border-b border-gray-200',
        }}
        content={{
          content: (
            <AddressForm
              address={addressData}
              key={addressData?.postalCode}
              onSubmit={onSubmit}
              t={t}
              locale={locale}
              {...rest}
              form={{
                ...form,
                ActionComponent: ({ isSubmitting }) => (
                  <div className='flex justify-center mt-6 gap-2 w-full col-span-6'>
                    <Button
                      aria-label='submit'
                      type='submit'
                      disabled={isSubmitting}
                      className='w-full md:w-fit md:min-w-[227px] md:px-[94px] h-auto py-2 text-md rounded-lg bg-primary text-white hover:bg-primary/80 flex justify-center'
                    >
                      {isSubmitting ? <GrowSpinner className='bg-white' /> : <>{t('update')}</>}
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
          className: 'p-0 !min-h-[600px] !max-h-[600px]',
        }}
        style={{ borderRadius: '16px', padding: '32px 12px 32px 24px' }}
      />
    </React.Fragment>
  );
};
