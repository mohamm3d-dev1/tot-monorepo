import { CategoryManager } from '@/ecommerce/modules/category';
import { SSRHandler } from '../../../ecommerce/modules/category/lib';
import { redirect } from '@/i18n/navigation';

export const Categories = async ({ locale }: { locale: string }) => {
  const result = await SSRHandler.searchCategories(
    {},
    { take: 1000, level: 2 },
    {
      onServerError() {
        redirect({ locale, href: '/404' });
      },
      onValidationError() {
        redirect({ locale, href: '/404' });
      },
    },
  );

  return (
    <CategoryManager
      locale={locale}
      template={{
        option: 'list',
        variant: {
          option: 'categoryList',
          props: {
            params: {
              take: 1000,
              level: 3,
              type: 'full',
            } as any,
            dataSource: result?.data?.data,
            isSelfFetch: false,
          },
        },
      }}
    />
  );
};
