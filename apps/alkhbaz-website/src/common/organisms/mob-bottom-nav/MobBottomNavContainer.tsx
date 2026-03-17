import { TNavMenu } from '@/ecommerce/modules/menu/lib';
import React from 'react';
import { MobBottomNavWrapper } from './MobBottomNavWrapper';
import { fetchNavigationMenu } from '@/ecommerce/modules/category/lib/ssr-handlers/childCategories';
import { env } from '@tot/core';
import { GlobalSearchCategories } from '@/common/molecules/GlobalSearchCategories';
import { loadDataJson } from '@/libs';

interface IProps {
  suggestProducts: React.ReactNode;
  navMenuItemParser?: (items: Array<TNavMenu>) => Array<TNavMenu>;
  locale: string;
}
export const MobBottomNavContainer = async ({
  suggestProducts,
  navMenuItemParser,
  locale,
}: IProps) => {
  const [navigationMenuRaw, [sidebarData]] = await Promise.all([
    fetchNavigationMenu(),
    loadDataJson<any>(['side-nav.json']),
  ]);

  const navigationMenu = navMenuItemParser
    ? navMenuItemParser(navigationMenuRaw)
    : navigationMenuRaw;

  return (
    <MobBottomNavWrapper
      suggestProducts={suggestProducts}
      items={navigationMenu}
      deliveryDate={env.DP_DELIVERY_DATE_NAME}
      categories={<GlobalSearchCategories locale={locale} />}
      sidebarData={sidebarData}
    />
  );
};
