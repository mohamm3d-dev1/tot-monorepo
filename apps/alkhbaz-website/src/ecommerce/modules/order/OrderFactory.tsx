import React from 'react';
import { OrderFactoryProps } from './lib';
import { OrderUIRegistry } from './templates';

export function OrderFactory({ config }: OrderFactoryProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = config;

  const componentMap = OrderUIRegistry[templateOption];

  if (!componentMap) {
    throw new Error(`Order component not found for template: ${templateOption}`, {
      cause: '404',
    });
  }

  const Component = componentMap[variantOption as keyof typeof componentMap];

  if (!Component) {
    throw new Error(`Order component not found for variant: ${variantOption}`, {
      cause: '404',
    });
  }

  const SafeComponent = Component as React.ComponentType<typeof variantProps>;

  return <SafeComponent {...variantProps} />;
}
