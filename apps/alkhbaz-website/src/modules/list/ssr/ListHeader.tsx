import { SSRHandler } from '@/ecommerce/modules/category/lib';
import { List } from '@/modules';
import { redirect } from '@navigation';

export const ListHeader = async ({
  locale,
  productLength,
}: {
  locale: string;
  productLength: number;
}) => {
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
  return <List.CSR.ListHeader totalCount={productLength} categoriesData={result?.data?.data} />;
};
