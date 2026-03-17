import React from 'react';
import { MenuUIRegistry } from './templates';
import { MenuFactoryProps } from './lib/types';

export function MenuFactory({ config }: MenuFactoryProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = config;

  const componentMap = MenuUIRegistry[templateOption];

  if (!componentMap) {
    throw new Error(`Menu component not found for template: ${templateOption}`, { cause: '404' });
  }

  const Component = componentMap[variantOption as keyof typeof componentMap];

  if (!Component) {
    throw new Error(`Menu component not found for variant: ${variantOption}`, { cause: '404' });
  }

  // ✅ Cast to correct props type (not `any`)
  const SafeComponent = Component as React.ComponentType<typeof variantProps>;

  return <SafeComponent {...variantProps} />;
}
