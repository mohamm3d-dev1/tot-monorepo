'use client';

import { ICombinedDrawerProps } from './types';

import { useLocale } from 'next-intl';
import { GlobalCart } from '@/common/organisms/cart/GlobalCart';
import { ModalDrawer } from '@/common/molecules/ModalDrawer';
import { CartFooter } from '@/common/organisms/cart/CartFooter';
import { CartHeader } from '@/common/organisms/cart/CartHeader';
import { GetComponentProps } from '@/helpers';

type TCartDrawerCart = ICombinedDrawerProps & {
  open: boolean;
  setOpen: (open: boolean) => void;
  suggestProducts: React.ReactNode;
  deliveryDate: string;
  blocks?: {
    modalDrawerProps?: GetComponentProps<typeof ModalDrawer>;
  };
};
export const CartDrawerUI = ({
  open,
  setOpen,
  cart,
  suggestProducts,
  deliveryDate,
  blocks,
}: TCartDrawerCart) => {
  const locale = useLocale();
  return (
    <ModalDrawer
      wrapperProps={{
        open: open,
        onOpenChange: setOpen,
      }}
      header={{
        content: (
          <CartHeader cart={cart!} locale={locale} setOpen={setOpen} deliveryDate={deliveryDate} />
        ),
        props: {
          className: 'max-sm:px-0',
        },
      }}
      content={{
        content: <GlobalCart cart={cart} deliveryDate={deliveryDate} />,
        props: {
          className:
            'bg-white w-full px-5 rounded-tl-4xl rounded-tr-4xl border border-primary/20 border-none [&>div:first-child]:bg-primary [&>div:first-child]:mb-4 flex flex-col ',
        },
      }}
      footer={{
        content: <CartFooter setOpen={setOpen} cart={cart!} suggestProducts={suggestProducts} />,
        props: {
          className: 'mb-3!',
        },
      }}
      {...blocks?.modalDrawerProps}
    />
  );
};
