'use client';
import { CartManagerModule } from '@/ecommerce/modules/cart';
import { useSession } from 'next-auth/react';

export const CartWrapper = ({ locale, deliveryDate }: { locale: string; deliveryDate: string }) => {
  const { data: session } = useSession();

  return (
    <CartManagerModule
      locale={locale}
      template={{
        option: 'page',
        variant: {
          option: 'cartPage',
          props: {
            deliveryDate: deliveryDate,
            session,
          },
        },
      }}
    />
  );
};
