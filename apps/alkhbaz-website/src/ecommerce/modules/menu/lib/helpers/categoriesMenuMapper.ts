import { GDTO } from '@tot/core';
import { TNavMenu } from '../types';

export const mapCategoriesToMenuItems = (categories: GDTO.ICategoryDTO[]): TNavMenu[] => {
  return categories?.map((cat) => ({
    label: cat?.name,
    url: `/categories/${cat?.slug ?? cat?.code}`,
    children: cat?.childCategories?.length
      ? {
          label: cat?.name,
          img: cat?.imgSrc ?? '',
          links: cat?.childCategories?.map((child) => ({
            label: child?.name,
            url: `/categories/${child?.slug ?? child?.code}`,
          })),
        }
      : undefined,
  }));
};
