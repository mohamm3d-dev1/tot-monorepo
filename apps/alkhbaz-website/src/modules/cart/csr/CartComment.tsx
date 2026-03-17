'use client';

import { useRef, useState } from 'react';
import { Loader2 } from 'lucide-react';

import { Actions } from '@tot/core';
import { useAppStore } from '@tot/ui';

export const CartComment = () => {
  const [isLoading, setIsLoading] = useState(false);
  const timeoutRef = useRef<NodeJS.Timeout | null>(null);
  const { changeDefaultCart, cart } = useAppStore((state) => ({
    changeDefaultCart: state.cart.changeDefaultCart,
    cart: state.cart.default,
  }));

  const onSubmit = async (value: string) => {
    setIsLoading(true);
    if (cart) {
      const { data } =
        (await Actions.graph.cart.addOrUpdateCartComment({
          cartId: cart.id!,
          type: 'full',
          comment: value,
        })) ?? {};

      if (data?.data) {
        changeDefaultCart(data.data);
      }
    }
    setIsLoading(false);
  };

  return (
    <div className={`relative`}>
      <textarea
        className='border w-full rounded-md border-gray/40 bg-white p-3 resize-none focus-visible:outline-none'
        rows={7}
        defaultValue={cart?.comment || ''}
        disabled={isLoading}
        onChange={(e) => {
          const value = e.target.value;

          if (timeoutRef.current) {
            clearTimeout(timeoutRef.current);
          }

          timeoutRef.current = setTimeout(() => {
            onSubmit(value);
          }, 600);
        }}
      />
      {isLoading && (
        <Loader2 className='animate-spin absolute bottom-3 right-2 cursor-default text-primary' />
      )}
    </div>
  );
};
