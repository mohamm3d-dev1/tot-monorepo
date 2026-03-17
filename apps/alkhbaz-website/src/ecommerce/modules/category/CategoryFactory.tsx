import React from 'react';

import { CategoryFactoryProps } from './lib';
import { CategoryUIRegistry } from './templates';

export function CategoryFactory({ config }: CategoryFactoryProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = config;

  const componentMap = CategoryUIRegistry[templateOption];

  if (!componentMap) {
    throw new Error(`Category component not found for template: ${templateOption}`, {
      cause: '404',
    });
  }

  const Component = componentMap[variantOption as keyof typeof componentMap];

  if (!Component) {
    throw new Error(`Category component not found for variant: ${variantOption}`, {
      cause: '404',
    });
  }

  const SafeComponent = Component as React.ComponentType<typeof variantProps>;

  return <SafeComponent {...variantProps} />;
}
