'use client';

import { memo } from 'react';
import { CartFactory } from './CartFactory';
import { CartFactoryConfiguration, CartManagerProps } from './lib/types/types';
import { useCart } from './lib/hooks';

function CartManagerModuleComponent({ template, locale }: CartManagerProps) {
  const {
    removeItemAction,
    isLoading,
    refreshCart,
    changeDefaultCart,
    updateItemQuantityInCartAction,
    updateDeliveryDateCartAction,
    addToCart,
    clearCartAction,
    refreshDefaultCartWithUserIdAndInventoryData,
    cart,
  } = useCart();
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = template;

  const enhancedProps: CartFactoryConfiguration['variant']['props'] = {
    ...variantProps,
    refreshCart,
    clearCartAction,
    removeItemAction,
    updateDeliveryDateCartAction,
    addToCart,
    updateItemQuantityInCartAction,
    changeDefaultCart,
    refreshDefaultCartWithUserIdAndInventoryData,
    cart,
    locale,
    isLoading,
  };

  return (
    <CartFactory
      config={
        {
          option: templateOption,
          variant: {
            option: variantOption,
            props: enhancedProps,
          },
        } as CartFactoryConfiguration
      }
    />
  );
}

export const CartManagerModule = memo(CartManagerModuleComponent);
