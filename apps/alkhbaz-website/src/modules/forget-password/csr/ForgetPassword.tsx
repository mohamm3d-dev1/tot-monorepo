'use client';
import { useTranslations } from 'next-intl';

import { ForgetPasswordForm, Title } from '@/common';

export const ForgetPassword = () => {
  const t = useTranslations('forget-password');
  const onSubmit = (values: any, formikHelpers: any) => {};

  return (
    <div className='w-full my-10 flex justify-center flex-col items-center gap-5'>
      <Title title={t('forgetPasswordTitle')} />
      <div className='xl:w-[30%] w-[80%] lg:w-[60%] bg-light rounded-xl md:p-6 p-4'>
        <ForgetPasswordForm onSubmit={onSubmit} t={t} />
      </div>
    </div>
  );
};
