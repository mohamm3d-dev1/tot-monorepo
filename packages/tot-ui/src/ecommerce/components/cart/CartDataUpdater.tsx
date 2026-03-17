'use client';
import { useSession } from 'next-auth/react';
import { useEffect } from 'react';

import { Actions } from '@tot/core';

import { useAppStore } from '../../hooks';

export const CartDataUpdater = () => {
  const { data: session, update } = useSession() as any;
  const { changeDefaultCart, cart } = useAppStore(state => ({
    changeDefaultCart: state.cart.changeDefaultCart,
    cart: state.cart.default,
  }));

  useEffect(() => {
    const getOrCreateCart = async () => {
      const { data: cartRes } = (await Actions.graph.cart.getOrCreateDefaultCart('withLineItems')) ?? {};
      if (cartRes?.data) {
        if (session?.user?.oldCartId) {
          const { data: newCart } =
            (await Actions.graph.cart.mergeCart({
              cartId: cartRes?.data?.id!,
              secondCartId: session?.user?.oldCartId!,
            })) ?? {};
          if (newCart?.data) {
            changeDefaultCart(newCart?.data);
            await update({ user: { ...session?.user, oldCartId: undefined } });
          } else {
            changeDefaultCart && changeDefaultCart(cartRes?.data);
          }
        } else changeDefaultCart && changeDefaultCart(cartRes?.data);
      }
    };
    if (session?.user?.id && (!cart || cart?.id !== session?.user?.id)) getOrCreateCart();
  }, [changeDefaultCart, session?.user, session?.user?.id]);

  return null;
};
