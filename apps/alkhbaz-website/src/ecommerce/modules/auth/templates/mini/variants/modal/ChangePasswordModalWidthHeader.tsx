'use client';

import { KeyRound } from 'lucide-react';
import { ChangePasswordModal } from './ChangePasswordModal';
import { GetComponentProps } from '@/helpers';
import { cn } from '@tot/ui';

type TChangePasswordProps = GetComponentProps<typeof ChangePasswordModal> & {
  classNameContainer?: string;
};
export const ChangePasswordModalWithHeader = ({
  classNameContainer,
  t,
  ...rest
}: TChangePasswordProps) => {
  return (
    <div
      className={cn(
        'flex flex-col gap-6 border border-gray/25 rounded-3xl mt-6',
        classNameContainer,
      )}
    >
      <div className='flex items-center bg-light rounded-3xl p-6 text-primary justify-between'>
        <div className='flex items-center gap-2 md:gap-4'>
          <KeyRound />
          <h4 className='font-bold text-[1rem] md:text-[1.25rem]'>{t('changePassword')}</h4>
        </div>
      </div>
      <ChangePasswordModal {...rest} t={t} />
    </div>
  );
};
