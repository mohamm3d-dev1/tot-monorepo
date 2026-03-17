import { CategoryManager } from '@/ecommerce/modules/category';
import { SSRHandler } from '@/ecommerce/modules/category/lib';
import { redirect } from '@/i18n/navigation';
import { env } from '@tot/core';

interface IProps {
  locale: string;
}
export const GlobalSearchCategories = async ({ locale }: IProps) => {
  const result = await SSRHandler.searchCategories(
    {},
    { take: 20, filter: `priority_${env.CATALOG_ID}_:0` },
    {
      onServerError() {
        return redirect({ locale, href: '/500' });
      },
      onValidationError() {
        return redirect({ locale, href: '/500' });
      },
    },
  );
  return (
    <CategoryManager
      template={{
        option: 'mini',
        variant: {
          option: 'categoriesArrowList',
          props: {
            actionFilter: {
              take: 20,
            },
            dataSource: result?.data?.data,
            isSelfFetch: false,
          },
        },
      }}
      locale={locale}
    />
  );
};
