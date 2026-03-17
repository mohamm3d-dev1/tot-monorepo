'use client';
import { Button, ButtonProps } from '@tot/ui';

import { CartComponentProps } from '../../lib/types/types';
import { SafeActionCallbacks } from '@/ecommerce/shared';
import { RemoveItemFromCartBtnSkeleton } from '@/common';

type RemoveItemButtonOwnProps = {
  itemId: string;
  children: React.ReactNode;
  callbacks?: SafeActionCallbacks<unknown, unknown>;
  buttonProps?: Omit<ButtonProps, 'onClick'>;
};

type IProps = CartComponentProps<RemoveItemButtonOwnProps>;

export const RemoveItemFromCartButton = ({
  removeItemAction,
  itemId,
  isLoading,
  callbacks,
  children,
  buttonProps,
}: IProps) => {
  const onRemoveItem = async () => {
    if (itemId) {
      await removeItemAction(itemId, {
        ...callbacks,
      });
    }
  };
  if (isLoading) {
    return <RemoveItemFromCartBtnSkeleton />;
  }
  return (
    <Button
      variant='ghost'
      size='sm'
      aria-label='Remove'
      onClick={onRemoveItem}
      className='rounded-xl p-0'
      {...buttonProps}
    >
      {children}
    </Button>
  );
};
