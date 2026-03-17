'use client';

import { CartSideNav } from '@/common/organisms/cart/CartSideNav';
import { CartComponentProps } from '../../../lib/types/types';
import { GetComponentProps } from '@/helpers';
import { CartHeaderMiniSkeleton } from '@/common';

type ICartSheetSidebar = CartComponentProps & {
  open: boolean;
  setOpen: (open: boolean) => void;
  suggestProducts: React.ReactNode;
  deliveryDate: string;
  blocks?: {
    cartSidebarProps?: GetComponentProps<typeof CartSideNav>;
  };
};

export const CartSheetSidebar = ({
  open,
  setOpen,
  deliveryDate,
  cart,
  isLoading,
  suggestProducts,
  blocks,
}: ICartSheetSidebar) => {
  if (isLoading) {
    return <CartHeaderMiniSkeleton />;
  }
  return (
    <CartSideNav
      deliveryDate={deliveryDate}
      cart={cart}
      open={open}
      setOpen={setOpen}
      suggestProducts={suggestProducts}
      {...blocks?.cartSidebarProps}
    />
  );
};
