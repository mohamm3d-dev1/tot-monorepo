'use client';
import React from 'react';

import { CartFactoryProps } from './lib/types/types';
import { CartUIRegistry } from './templates/CartUIRegistry';

export function CartFactory({ config }: CartFactoryProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = config;

  const componentMap = CartUIRegistry[templateOption];

  if (!componentMap) {
    throw new Error(`Cart component not found for template: ${templateOption}`, { cause: '404' });
  }

  const Component = componentMap[variantOption as keyof typeof componentMap];

  if (!Component) {
    throw new Error(`Cart component not found for variant: ${variantOption}`, { cause: '404' });
  }

  // ✅ Cast to correct props type (not `any`)
  const SafeComponent = Component as React.ComponentType<typeof variantProps>;

  return <SafeComponent {...variantProps} />;
}
