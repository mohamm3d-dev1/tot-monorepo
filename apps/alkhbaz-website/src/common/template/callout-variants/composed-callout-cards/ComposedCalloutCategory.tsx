import { CategoryManager } from '../../../../ecommerce/modules/category';
import { SSRHandler } from '../../../../ecommerce/modules/category/lib';

export const ComposedCalloutCategory = async ({ locale }: { locale: string }) => {
  const result = await SSRHandler.getChildCategoriesByCategorySlug(
    {
      slug: 'highlighted-category',
    },
    { take: 6 },
  );
  if (!result.data?.data?.length) return null;
  return (
    <CategoryManager
      template={{
        option: 'callout',
        variant: {
          option: 'categoryCalloutCard',
          props: {
            actionFilter: {
              take: 6,
            },
            dataSource: {
              pageInfo: {
                hasNextPage: false,
                hasPreviousPage: false,
              },
              items: result.data?.data,
              totalCount: result.data?.data?.length,
            },
            isSelfFetch: false,
          },
        },
      }}
      locale={locale}
    />
  );
};
