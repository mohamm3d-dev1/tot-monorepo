import { getServerAuthSession } from '@/auth';

import { getContactDetails } from './helpers';
import { ChangePasswordModalWrapper, MyAccountWrapper } from '../client';
import { redirect } from '@/i18n/navigation';

export const SsrMyAccount = async ({ locale }: { locale: 'ar' | 'en' }) => {
  const session = await getServerAuthSession();
  const { data } = await getContactDetails({
    id: session?.user?.memberId ?? '',
    locale,
  });
  if (!data?.data) return redirect({ href: '/500', locale });
  return (
    <>
      <MyAccountWrapper data={data?.data} locale={locale} />
      <ChangePasswordModalWrapper locale={locale} />
    </>
  );
};
