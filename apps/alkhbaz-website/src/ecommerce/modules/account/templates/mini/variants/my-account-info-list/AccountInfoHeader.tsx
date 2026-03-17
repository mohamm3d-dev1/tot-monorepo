'use client';

import React, { useState } from 'react';
import { useTranslations } from 'next-intl';
import { SquarePen, UserPen } from 'lucide-react';
import { Button } from '@tot/ui';
import { GDTO } from '@tot/core';
import { GetComponentProps } from '@/helpers';
import { ChangeProfileInfoModal } from '../../../blocks';
import { useRouter } from '@navigation';

export type AccountInfoHeaderProps = {
  data: GDTO.IContactDTO | undefined;
  editButton?: GetComponentProps<typeof Button>;
  changeProfileInfo: (params: any, callbacks?: any) => Promise<any>;
  session: any;
};

export const AccountInfoHeader = ({
  data,
  editButton,
  changeProfileInfo,
  session,
}: AccountInfoHeaderProps) => {
  const t = useTranslations('profile');
  const [open, setOpen] = useState(false);
  const router = useRouter();
  return (
    <React.Fragment>
      <div className='flex items-center bg-light rounded-3xl p-6 text-primary justify-between'>
        <div className='flex items-center gap-2 md:gap-4'>
          <UserPen />
          <h4 className='font-bold text-[1rem] md:text-[1.25rem]'>{t('personalInformation')}</h4>
        </div>
        <Button
          aria-label='Edit Account'
          variant='ghost'
          className='flex items-center underline underline-offset-4 px-0! py-0!'
          {...editButton}
          onClick={() => {
            setOpen(true);
          }}
        >
          {t('edit')}
          <SquarePen size={18} className='text-primary' />
        </Button>
      </div>
      <ChangeProfileInfoModal
        open={open}
        data={data}
        setOpen={setOpen}
        onSubmit={async (values: any, formikHelpers: any) => {
          const submittedValues = {
            id: session?.user?.memberId,
            firstName: values.name,
            lastName: values.name,
            phone: values.phone,
            email: values.email,
          };
          await changeProfileInfo(submittedValues, {
            onSuccess: async (data: any) => {
              router.refresh();
              setOpen(false);
            },
            onServerError(error: any) {
              formikHelpers.setFieldError('errorSummary', t('genericErrMsg'));
            },
            onValidationError(error: any) {
              formikHelpers.setFieldError('errorSummary', t('genericErrMsg'));
            },
          });
        }}
      />
    </React.Fragment>
  );
};
