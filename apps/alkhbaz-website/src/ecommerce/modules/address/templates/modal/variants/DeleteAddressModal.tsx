import React from 'react';
import { GDTO } from '@tot/core';
import { Utils } from '@tot/ui';
import { DeleteModal } from '@/common';
import { GetComponentProps } from '@/helpers';
import { SafeActionCallbacks } from '@/ecommerce/shared';

type TDeleteAddressModal = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
  t: any;
  toast: any;
  session: any | null;
  handleRefresh: () => void;
  address: GDTO.IMemberAddressDTO;
  callbacks?: SafeActionCallbacks<unknown, unknown> | undefined;
  blocks?: {
    deleteModalProps?: GetComponentProps<typeof DeleteModal>;
  };
  deleteMyAddress: any;
  isLoading: boolean;
  locale: string;
};

export const DeleteAddressModal = ({
  deleteMyAddress,
  open,
  setOpen,
  t,
  toast,
  session,
  callbacks,
  address,
  isLoading,
  locale,
  blocks,
}: TDeleteAddressModal) => {
  const handleDeleteAddress = async () => {
    if (!session?.user?.memberId) {
      return toast({
        title: t(`sessionNotFound`),
        variant: 'error',
      });
    }
    await deleteMyAddress(
      {
        memberId: session?.user?.memberId,
        address: {
          ...(Utils.cleanEmpty(address) as GDTO.IMemberAddressDTO),
          key: address.id!,
        },
      },
      { ...callbacks },
    );
  };

  return (
    <DeleteModal
      open={open}
      setOpen={setOpen}
      t={t}
      handleDelete={handleDeleteAddress}
      isLoading={isLoading}
      locale={locale}
      {...blocks?.deleteModalProps}
    />
  );
};
