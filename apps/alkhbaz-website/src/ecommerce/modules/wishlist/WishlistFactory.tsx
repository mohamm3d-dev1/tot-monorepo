import React from 'react';

import { WishlistFactoryProps } from './lib';
import { WishlistUIRegistry } from './templates';

export function WishlistFactory({ config }: WishlistFactoryProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = config;

  const componentMap = WishlistUIRegistry[templateOption];

  if (!componentMap) {
    throw new Error(`Wishlist component not found for template: ${templateOption}`, {
      cause: '404',
    });
  }

  const Component = componentMap[variantOption as keyof typeof componentMap];

  if (!Component) {
    throw new Error(`Wishlist component not found for variant: ${variantOption}`, {
      cause: '404',
    });
  }

  const SafeComponent = Component as React.ComponentType<typeof variantProps>;

  return <SafeComponent {...variantProps} />;
}
