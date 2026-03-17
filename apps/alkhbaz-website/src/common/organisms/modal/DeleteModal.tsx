'use client';

import React from 'react';
import { Trash, Trash2, UserPen, X } from 'lucide-react';

import { Button, GrowSpinner } from '@tot/ui';
import { Modal } from '@/common';
import { GetComponentProps } from '@/helpers';

interface IProps {
  handleDelete: () => void;
  t: any;
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  isLoading: boolean;
  locale: string;
  blocks?: {
    modalProps?: GetComponentProps<typeof Modal>;
  };
}
export const DeleteModal = ({
  handleDelete,
  isLoading,
  open,
  setOpen,
  t,
  locale,
  blocks,
}: IProps) => {
  const handleClose = () => {
    setOpen(false);
  };
  return (
    <React.Fragment>
      <Button
        aria-label='Delete Address'
        variant='ghost'
        radius='full'
        className='flex items-center h-12 px-0! py-0!'
        onClick={() => setOpen(true)}
      >
        <Trash width={24} height={24} className='text-[#FE5C5C]' />
      </Button>
      <Modal
        open={open}
        onOpenChange={setOpen}
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
        header={{
          className: 'flex justify-between items-center w-full p-0',
          content: (
            <React.Fragment>
              <div className='flex items-center gap-2'>
                <UserPen className='w-6 h-6 text-primary ' />
                <p className='text-[1rem] md:text-[1.125rem]'>{t('deleteAddress')}</p>
              </div>
              <X className='w-6 h-6 cursor-pointer' onClick={handleClose} />
            </React.Fragment>
          ),
          wrapperClassName: 'border-b border-gray-200',
        }}
        content={{
          content: (
            <div className=' w-full flex flex-col items-center text-center gap-4'>
              <div className='bg-[#FE5C5C] text-white p-4 rounded-full'>
                <Trash2 className='w-6 h-6' />
              </div>

              <h2 className='text-[1rem] md:text-[1.25rem] font-semibold'>{t('deleteAddress')}</h2>
              <p className='text-sm md:text-[1rem] text-muted-foreground'>
                {t('doYouWantToRemove')}
              </p>

              <div className='flex flex-col sm:flex-row w-full gap-3 pt-4'>
                <Button
                  aria-label={t('confirm')}
                  className='w-full rounded-full bg-[#FE5C5C] hover:bg-[#FE5C5C] h-12 text-white text-md'
                  onClick={handleDelete}
                  disabled={isLoading}
                >
                  {isLoading ? (
                    <GrowSpinner className='mr-2 size-4 bg-white animate-spin' />
                  ) : (
                    t('confirm')
                  )}
                </Button>
                <Button
                  aria-label={t('cancel')}
                  variant='ghost'
                  className='w-full rounded-full h-12 text-md bg-transparent border border-gray-100'
                  onClick={handleClose}
                >
                  {t('cancel')}
                </Button>
              </div>
            </div>
          ),
          wrapperClassName: 'border-gray/25 rounded-2xl p-0  ',
          className: 'p-0 !min-h-[270px] !max-h-[270px]',
        }}
        {...blocks?.modalProps}
      />
    </React.Fragment>
  );
};
