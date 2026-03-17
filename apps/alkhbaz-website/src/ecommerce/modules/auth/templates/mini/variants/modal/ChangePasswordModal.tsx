'use client';

import React from 'react';
import { AuthComponentProps } from '../../../../lib';
import { KeyRound, SquarePen, X } from 'lucide-react';

import { Button, GrowSpinner } from '@tot/ui';
import { ChangePasswordForm, Modal } from '@/common';
import { SafeActionCallbacks } from '@/ecommerce/shared';
import { GetComponentProps } from '@/helpers';

type TChangeAuthPassword = AuthComponentProps & {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  t: any;
  userId?: string;
  callbacks?: SafeActionCallbacks<unknown, unknown> | undefined;
  blocks?: {
    modalProps?: GetComponentProps<typeof Modal>;
    changePasswordFormProps?: GetComponentProps<typeof ChangePasswordForm>;
  };
};

export const ChangePasswordModal = ({
  changeAuthPassword,
  open,
  setOpen,
  userId,
  callbacks,
  t,
  blocks,
}: TChangeAuthPassword) => {
  const handleClose = () => {
    setOpen(false);
  };
  const onSubmit = async (values: any, formikHelpers: any) => {
    const submittedValues = { ...values, id: userId };
    await changeAuthPassword(submittedValues, {
      ...callbacks,
    });
  };
  return (
    <Modal
      open={open}
      onOpenChange={setOpen}
      wrapperClassName='change-password-modal'
      header={{
        className: 'flex justify-between items-center w-full',
        content: (
          <React.Fragment>
            <div className='flex items-center gap-2'>
              <KeyRound className='w-6 h-6 text-primary ' />
              <p className='text-[1rem] md:text-[1.125rem]'>{t('changePassword')}</p>
            </div>
            <X className='w-6 h-6 cursor-pointer' onClick={handleClose} />
          </React.Fragment>
        ),
      }}
      content={{
        content: (
          <ChangePasswordForm
            onSubmit={onSubmit}
            t={t}
            form={{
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
            {...blocks?.changePasswordFormProps}
          />
        ),
        wrapperClassName: 'border-gray/30 rounded-2xl p-0 !max-w-[675px] w-full',
        className: 'p-0 !min-h-[400px] !max-h-[400px]',
      }}
      trigger={{
        content: (
          <div className='flex text-primary items-center px-5 mb-5'>
            <SquarePen />
            <Button
              aria-label='change-password'
              variant='ghost'
              className='cursor-pointer text-primary flex justify-start underline underline-offset-4 text-md px-2'
              type='button'
            >
              {t('changePassword')}
            </Button>
          </div>
        ),

        className: 'w-full',
      }}
      style={{ borderRadius: '16px', padding: '32px 24px' }}
      {...blocks?.modalProps}
    />
  );
};
