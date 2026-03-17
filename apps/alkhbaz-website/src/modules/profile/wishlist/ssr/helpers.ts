import { Actions } from '@tot/core';
import { redirect } from '@navigation';

const getDefaultWishlist = async ({ locale }: { locale: 'ar' | 'en' }) => {
  const { data, serverError, validationErrors } =
    (await Actions.graph.account.getDefaultWishlist()) ?? {};
  if (serverError || validationErrors || data?.error) redirect({ href: '/500', locale });
  return {
    data,
    serverError,
    validationErrors,
  };
};

export { getDefaultWishlist };
