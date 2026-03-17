'use client';

import React from 'react';
import { UserPen, X } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { GDTO } from '@tot/core';
import { Button, GrowSpinner } from '@tot/ui';
import { Modal, InformationForm } from '@/common';
import { GetComponentProps } from '@/helpers';

interface IChangeProfileInfoModalProps {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  data: GDTO.IContactDTO | undefined;
  onSubmit: (values: any, formikHelpers: any) => void;
  modalProps?: Omit<GetComponentProps<typeof Modal>, 'onOpenChange' | 'open' | 'data'>;
  formProps?: Omit<GetComponentProps<typeof InformationForm>, 'onSubmit'>;
}
export const ChangeProfileInfoModal = ({
  data,
  open,
  setOpen,
  onSubmit,
  formProps,
  modalProps,
}: IChangeProfileInfoModalProps) => {
  const t = useTranslations('profile');
  const handleClose = () => {
    setOpen(false);
  };
  return (
    <Modal
      open={open}
      onOpenChange={(o: boolean) => setOpen(o)}
      header={{
        className: 'flex justify-between items-center w-full',
        content: (
          <React.Fragment>
            <div className='flex items-center gap-2'>
              <UserPen className='w-6 h-6 text-primary' />
              <p className='text-[1rem] md:text-[1.125rem]'>{t('editPersonalInfo')}</p>
            </div>
            <X className='w-6 h-6 cursor-pointer' onClick={handleClose} />
          </React.Fragment>
        ),
      }}
      content={{
        content: (
          <InformationForm
            data={data}
            onSubmit={onSubmit}
            t={t}
            form={{
              ActionComponent: ({ isSubmitting }) => (
                <div className='flex justify-center  mt-6 gap-2 w-full col-span-6'>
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
                    onClick={handleClose}
                    className='w-full md:w-fit md:min-w-[227px] md:px-[94px] h-auto py-2 text-md border border-primary text-primary rounded-lg hover:bg-white hover:text-primary flex justify-center'
                  >
                    {t('cancel')}
                  </Button>
                </div>
              ),
            }}
            {...formProps}
          />
        ),
        wrapperClassName: 'border-gray/25 rounded-2xl p-0 !max-w-[625px] w-full ',
        className: 'p-0 !min-h-[280px] !max-h-[280px]',
      }}
      {...modalProps}
    />
  );
};
