'use client';

import { memo } from 'react';
import { FulFillmentFactory } from './FulFillmentFactory';
import {
  FulfillmentFactoryConfiguration,
  FulFillmentManagerProps,
  useFulFillmentCenters,
} from './lib';

function FulFillmentManagerComponent({ template, locale }: FulFillmentManagerProps) {
  const { getAllFulFillmentCenters: getAllFulFillmentCenters, isLoading } = useFulFillmentCenters();

  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = template;

  const enhancedProps: FulfillmentFactoryConfiguration['variant']['props'] = {
    ...variantProps,
    getAllFulFillmentCenters,
    isLoading,
    locale,
  };

  return (
    <FulFillmentFactory
      config={
        {
          option: templateOption,
          variant: {
            option: variantOption,
            props: enhancedProps,
          },
        } as FulfillmentFactoryConfiguration
      }
    />
  );
}
export const FulFillmentManager = memo(FulFillmentManagerComponent);
