import React from 'react';

import { FulFillmentFactoryProps } from './lib';
import { FulfillmentUIRegistry } from './templates';

export function FulFillmentFactory({ config }: FulFillmentFactoryProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = config;

  const componentMap = FulfillmentUIRegistry[templateOption];

  if (!componentMap) {
    throw new Error(`FulFillment component not found for template: ${templateOption}`, {
      cause: '404',
    });
  }

  const Component = componentMap[variantOption as keyof typeof componentMap];

  if (!Component) {
    throw new Error(`FulFillment component not found for variant: ${variantOption}`, {
      cause: '404',
    });
  }

  const SafeComponent = Component as React.ComponentType<typeof variantProps>;

  return <SafeComponent {...variantProps} />;
}
