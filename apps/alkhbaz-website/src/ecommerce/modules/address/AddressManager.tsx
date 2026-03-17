'use client';

import { memo } from 'react';
import { AddressFactoryConfiguration, AddressManagerProps, useAddress } from './lib';
import { AddressFactory } from './AddressFactory';

function AddressManagerComponent({ template, locale }: AddressManagerProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = template;
  const { addMyAddress, deleteMyAddress, isLoading, updateMyAddress } = useAddress();
  const enhancedProps: AddressFactoryConfiguration['variant']['props'] = {
    ...variantProps,
    addMyAddress,
    updateMyAddress,
    deleteMyAddress,
    isLoading,
    locale,
  };

  return (
    <AddressFactory
      config={
        {
          option: templateOption,
          variant: {
            option: variantOption,
            props: enhancedProps,
          },
        } as AddressFactoryConfiguration
      }
    />
  );
}

export const AddressManager = memo(AddressManagerComponent);
