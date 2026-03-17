'use client';
import { useState } from 'react';
import { AuthManager } from '@/ecommerce/modules/auth';
import { useSonnerToast } from '@tot/ui';
import { useTranslations } from 'next-intl';
import { useSession } from 'next-auth/react';

export const ChangePasswordModalWrapper = ({ locale }: { locale: string }) => {
  const { toast } = useSonnerToast();
  const [open, setOpen] = useState<boolean>(false);
  const { data: session } = useSession();
  const t = useTranslations('profile');
  const handleChange = () => {
    setOpen((prev) => !prev);
  };
  return (
    <AuthManager
      locale={locale}
      template={{
        option: 'mini',
        variant: {
          option: 'changePasswordModalWithHeader',
          props: {
            open,
            setOpen,
            t,
            userId: session?.user?.id,
            callbacks: {
              onSuccess(data: any) {
                handleChange();
                console.log(data);
              },
              onServerError(error: any) {
                toast({
                  variant: 'error',
                  title: t('changePasswordServerErr'),
                });
                console.log(error);
              },
              onValidationError(error: any) {
                toast({
                  variant: 'error',
                  title: t('changePasswordValidationErr'),
                });
                console.log(error);
              },
            },
          },
        },
      }}
    />
  );
};
