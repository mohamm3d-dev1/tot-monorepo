import { SSRHandler } from '@/ecommerce/modules/address/lib/ssr-handlers';
import { redirect } from '@/i18n/navigation';
import { AddressesWrapper } from '../client';
export const SsrAddresses = async ({ locale }: { locale: 'ar' | 'en' }) => {
  const { getMyAddresses } = SSRHandler;
  const { data } = await getMyAddresses(
    {},
    {
      onServerError: () => {
        redirect({ href: '/500', locale });
      },
      onValidationError: () => {
        redirect({ href: '/500', locale });
      },
    },
  );
  return <AddressesWrapper data={data?.data} locale={locale} />;
};
