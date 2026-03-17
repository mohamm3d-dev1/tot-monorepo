'use client';

import { memo } from 'react';
import { OrderFactory } from './OrderFactory';
import { OrderFactoryConfiguration, OrderManagerProps } from './lib';
import { useOrder } from './lib/hooks';

function OrderManagerComponent({ template, locale }: OrderManagerProps) {
  const { isLoading, updateOrderSource, updateOrderStatus } = useOrder();
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = template;
  const enhancedProps: OrderFactoryConfiguration['variant']['props'] = {
    ...variantProps,
    locale,
    updateOrderSource,
    updateOrderStatus,
  };

  return (
    <OrderFactory
      config={
        {
          option: templateOption,
          variant: {
            option: variantOption,
            props: enhancedProps,
          },
        } as OrderFactoryConfiguration
      }
    />
  );
}

export const OrderManager = memo(OrderManagerComponent);
