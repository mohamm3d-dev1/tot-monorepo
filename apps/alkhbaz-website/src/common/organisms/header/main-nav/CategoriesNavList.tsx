import { fetchNavigationMenu } from '@/ecommerce/modules/category/lib/ssr-handlers/childCategories';
import { MenuManager } from '@/ecommerce/modules/menu/MenuManager';

type TNavMenu = {
  label: string;
  url: string;
  img?: string;
  children?: {
    label: string;
    img?: string;
    links: { label: string; url: string }[];
  };
};

export const CategoriesNavList = async ({
  locale,
  navMenuItemParser,
}: {
  locale: string;
  navMenuItemParser?: (items: Array<TNavMenu>) => Array<TNavMenu>;
}) => {
  const navigationMenu = navMenuItemParser
    ? navMenuItemParser(await fetchNavigationMenu())
    : await fetchNavigationMenu();

  return (
    <MenuManager
      template={{
        option: 'hovered',
        variant: {
          option: 'HoveredNavigationMenuWithMobileCarousel',
          props: {
            dataSource: navigationMenu,
          },
        },
      }}
      locale={locale}
    />
  );
};
