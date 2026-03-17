import { redirect } from '@/i18n/navigation';
import { CategoryManager } from '../../../ecommerce/modules/category';
import { getTranslations } from 'next-intl/server';
import { SSRHandler, TParamCategories } from '../../../ecommerce/modules/category/lib';

export const FooterCategories = async ({
  locale,
  searchCategoriesFilter,
}: {
  locale: string;
  searchCategoriesFilter?: TParamCategories;
}) => {
  const t = await getTranslations('footer');
  const result = await SSRHandler.searchCategories(
    {},
    {
      take: 6,
      ...(searchCategoriesFilter ?? {}),
    },
    {
      onServerError() {
        return redirect({ locale, href: '/404' });
      },
      onValidationError() {
        return redirect({ locale, href: '/404' });
      },
    },
  );
  return (
    <CategoryManager
      locale={locale}
      template={{
        option: 'mini',
        variant: {
          option: 'footer',
          props: {
            params: {
              take: 6,
            },
            dataSource: result?.data?.data,
            isSelfFetch: false,
            title: t('categories'),
          },
        },
      }}
    />
  );
};
