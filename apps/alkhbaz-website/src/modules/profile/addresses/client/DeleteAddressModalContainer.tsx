'use client';

import { useCallback, useState } from 'react';
import { useRouter } from '@navigation';
import { useSession } from 'next-auth/react';
import { useLocale, useTranslations } from 'next-intl';
import { useSonnerToast } from '@tot/ui';
import { AddressManager } from '@/ecommerce/modules/address';
import { GDTO } from '@tot/core';

export const DeleteAddressModalContainer = ({ address }: { address: GDTO.IMemberAddressDTO }) => {
  const [open, setOpen] = useState(false);
  const t = useTranslations('profile');
  const locale = useLocale();
  const router = useRouter();
  const { data: session } = useSession();
  const { toast } = useSonnerToast();
  const handleRefresh = useCallback(() => {
    router.refresh();
  }, [router]);
  const handleClose = useCallback(() => {
    setOpen(false);
  }, []);
  return (
    <AddressManager
      locale={locale}
      template={{
        option: 'modal',
        variant: {
          option: 'deleteAddressModal',
          props: {
            open,
            t,
            address,
            handleRefresh,
            toast,
            session,
            setOpen,
            callbacks: {
              onSuccess: async (data: any) => {
                handleClose();
                handleRefresh();
                toast({
                  title: t(`successDeleteMsg`),
                  variant: 'success',
                });
              },
              onServerError(error: any) {
                return toast({
                  title: t(`GENERIC_ERR_MSG`),
                  variant: 'error',
                });
              },
              onValidationError(error: any) {
                return toast({
                  title: t(`GENERIC_ERR_MSG`),
                  variant: 'error',
                });
              },
            },
          },
        },
      }}
    />
  );
};
