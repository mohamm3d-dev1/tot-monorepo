import React from 'react';
import { AddressFactoryProps } from './lib';
import { AddressUIRegistry } from './templates';

export function AddressFactory({ config }: AddressFactoryProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = config;

  const componentMap = AddressUIRegistry[templateOption];

  if (!componentMap) {
    throw new Error(`Address component not found for template: ${templateOption}`, {
      cause: '404',
    });
  }

  const Component = componentMap[variantOption as keyof typeof componentMap];

  if (!Component) {
    throw new Error(`Address component not found for variant: ${variantOption}`, {
      cause: '404',
    });
  }

  const SafeComponent = Component as React.ComponentType<typeof variantProps>;

  return <SafeComponent {...variantProps} />;
}
