import { Actions, GDTO } from '@tot/core';
import { redirect } from '@navigation';

export const fetchNavigationMenu = async () => {
  try {
    const {
      data: categories,
      serverError,
      validationErrors,
    } = (await Actions.graph.category.searchCategories({
      take: 1000,
      sort: 'createdDate:desc',
    })) ?? {};

    if (serverError || validationErrors || !categories?.data) {
      redirect({ locale: 'en', href: '/500' });
      return [];
    }

    const rootCategories = (categories?.data?.items ?? [])?.filter(
      (category: GDTO.ICategoryDTO) => category.level === 1,
    );

    const navigationMenu = await Promise.all(
      rootCategories?.map(async (category: GDTO.ICategoryDTO) => {
        const { data: subCategoriesData } =
          (await Actions.graph.category.getChildCategories({
            categoryId: category.id,
            maxLevel: 1,
            onlyActive: true,
          })) ?? {};

        const subCategories = subCategoriesData?.data ?? [];
        return {
          label: category.seoInfo?.pageTitle ?? category.name,
          url: `/list?filter=${category.id}___${category.name}`,
          img: category.images?.find((img) => img.group === 'thumbnail')?.url ?? category?.imgSrc,
          children: {
            label: category.seoInfo?.pageTitle ?? category.name,
            url: `/list?filter=${category.id}___${category.name}`,
            links: subCategories?.map((subCat: GDTO.ICategoryDTO) => ({
              label: subCat.seoInfo?.pageTitle ?? subCat.name,
              url: `/list?filter=${subCat.id}___${subCat.name}`,
            })),
          },
        };
      }),
    );

    return navigationMenu;
  } catch (error) {
    console.error('Error fetching navigation menu:', error);
    redirect({ locale: 'en', href: '/500' });
    return [];
  }
};
