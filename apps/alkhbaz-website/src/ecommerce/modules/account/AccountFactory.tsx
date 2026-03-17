import React from 'react';

import { AccountUIRegistry } from './templates';
import { AccountFactoryProps } from './lib/types';

export function AccountFactory({ config }: AccountFactoryProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = config;

  const componentMap = AccountUIRegistry[templateOption];

  if (!componentMap) {
    throw new Error(`Account component not found for template: ${templateOption}`, {
      cause: '404',
    });
  }

  const Component = componentMap[variantOption as keyof typeof componentMap];

  if (!Component) {
    throw new Error(`Account component not found for variant: ${variantOption}`, {
      cause: '404',
    });
  }

  const SafeComponent = Component as React.ComponentType<typeof variantProps>;

  return <SafeComponent {...variantProps} />;
}
