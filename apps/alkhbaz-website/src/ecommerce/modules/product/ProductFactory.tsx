import React from 'react';

import { ProductFactoryProps } from './lib';
import { ProductUIRegistry } from './templates';

export function ProductFactory({ config }: ProductFactoryProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = config;

  const componentMap = ProductUIRegistry[templateOption];

  if (!componentMap) {
    throw new Error(`Product component not found for template: ${templateOption}`, {
      cause: '404',
    });
  }

  const Component = componentMap[variantOption as keyof typeof componentMap];

  if (!Component) {
    throw new Error(`Product component not found for variant: ${variantOption}`, {
      cause: '404',
    });
  }

  const SafeComponent = Component as React.ComponentType<typeof variantProps>;

  return <SafeComponent {...variantProps} />;
}
