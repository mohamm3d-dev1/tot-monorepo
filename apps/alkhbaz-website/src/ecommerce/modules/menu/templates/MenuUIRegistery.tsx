import { HoveredNavigationMenuWithMobileCarousel } from './hovered';

export type MenuComponentsRegistry = {
  hovered: {
    HoveredNavigationMenuWithMobileCarousel: typeof HoveredNavigationMenuWithMobileCarousel;
  };
};

export const MenuUIRegistry: MenuComponentsRegistry = {
  hovered: {
    HoveredNavigationMenuWithMobileCarousel: HoveredNavigationMenuWithMobileCarousel,
  },
};
