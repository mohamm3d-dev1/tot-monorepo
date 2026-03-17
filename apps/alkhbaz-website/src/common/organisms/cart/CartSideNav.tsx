import { useLocale } from 'next-intl';

import { GlobalCart } from './GlobalCart';
import { GDTO } from '@tot/core';
import { Offcanvas } from '@/common/molecules/Offcanvas';
import { CartFooter } from './CartFooter';
import { CartHeader } from './CartHeader';

interface MenuDrawerProps {
  open: boolean;
  setOpen: (open: boolean) => void;
  cart?: GDTO.ICartDTO;
  suggestProducts: React.ReactNode;
  deliveryDate: string;
}

export const CartSideNav = ({
  open,
  setOpen,
  cart,
  suggestProducts,
  deliveryDate,
}: MenuDrawerProps) => {
  const locale = useLocale();

  return (
    <Offcanvas
      wrapperProps={{
        open: open,
        onOpenChange: setOpen,
      }}
      header={{
        content: (
          <CartHeader cart={cart!} locale={locale} setOpen={setOpen} deliveryDate={deliveryDate} />
        ),
        props: {},
      }}
      content={{
        content: <GlobalCart cart={cart} deliveryDate={deliveryDate} />,
        props: {
          side: locale === 'ar' ? 'right' : 'left',
          dir: locale === 'ar' ? 'rtl' : 'ltr',
        },
      }}
      footer={{
        content: <CartFooter cart={cart!} setOpen={setOpen} suggestProducts={suggestProducts} />,
        props: {},
      }}
    />
  );
};
