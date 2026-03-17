import { redirect } from '@navigation';
import { Actions } from '@tot/core';

const getCustomerOrders = async ({ locale }: { locale: 'ar' | 'en' }) => {
  const { data, serverError, validationErrors } =
    (await Actions.graph.account.getCustomerOrders({
      sort: 'createdDate:desc',
      take: 1000,
    })) ?? {};

  if (serverError || validationErrors || data?.error) redirect({ href: '/500', locale });
  return {
    data,
    serverError,
    validationErrors,
  };
};
export { getCustomerOrders };
