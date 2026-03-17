import { BaseManagerProps, FactoryConfiguration } from '../../../../shared';
import { MenuComponentsRegistry } from '../../templates';

export type TNavMenu = {
  label: string;
  url: string;
  img?: string;
  children?: {
    label: string;
    img?: string;
    links: { label: string; url: string }[];
  };
};

export interface MenuUIProps {
  locale: string;
}

// ----------------------------------------------
export type MenuComponentProps<T extends object = object> = MenuUIProps & T;

// ----------------------------------------------
// Create type-safe configuration definition
// ----------------------------------------------
export type MenuFactoryConfiguration = FactoryConfiguration<
  keyof MenuComponentsRegistry,
  MenuComponentsRegistry,
  MenuUIProps
>;

// ----------------------------------------------
// Define the factory props (for <MenuFactory />)
// ----------------------------------------------
export interface MenuFactoryProps {
  config: MenuFactoryConfiguration;
}

export type MenuManagerProps = BaseManagerProps<MenuComponentsRegistry, MenuUIProps> & {
  locale: string;
};
