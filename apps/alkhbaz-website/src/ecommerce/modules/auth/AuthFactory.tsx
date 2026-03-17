import React from 'react';

import { AuthFactoryProps, authUIRegistry } from './lib';

export function AuthFactory({ config }: AuthFactoryProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = config;

  const componentMap = authUIRegistry[templateOption];

  if (!componentMap) {
    throw new Error(`Auth component not found for template: ${templateOption}`, { cause: '404' });
  }

  const Component = componentMap[variantOption as keyof typeof componentMap];

  if (!Component) {
    throw new Error(`Auth component not found for variant: ${variantOption}`, { cause: '404' });
  }

  // ✅ Cast to correct props type (not `any`)
  const SafeComponent = Component as React.ComponentType<typeof variantProps>;

  return <SafeComponent {...variantProps} />;
}
