'use client';

import { MenuFactoryConfiguration, MenuManagerProps } from './lib';
import { MenuFactory } from './MenuFactory';

export function MenuManager({ template, locale }: MenuManagerProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = template;

  //   if (isLoading) return <div>Loading ....</div>;

  const enhancedProps: MenuFactoryConfiguration['variant']['props'] = {
    ...variantProps,
    locale,
  };

  return (
    <MenuFactory
      config={
        {
          option: templateOption,
          variant: {
            option: variantOption,
            props: enhancedProps,
          },
        } as MenuFactoryConfiguration
      }
    />
  );
}
