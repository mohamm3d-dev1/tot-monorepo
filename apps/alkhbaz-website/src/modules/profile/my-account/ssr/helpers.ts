import { redirect } from '@navigation';
import { Actions } from '@tot/core';

const getContactDetails = async ({ id, locale }: { id: string; locale: 'ar' | 'en' }) => {
  const {
    data: contact,
    serverError,
    validationErrors,
  } = (await Actions.graph.account.getContactDetails(id)) ?? {};

  if (serverError || validationErrors || contact?.error || !contact?.data)
    redirect({ href: '/500', locale });

  return {
    data: contact,
    serverError,
    validationErrors,
  };
};
export { getContactDetails };
