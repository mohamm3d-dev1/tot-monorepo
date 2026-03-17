import { redirect } from '@/i18n/navigation';
import { getTranslations } from 'next-intl/server';
import { FulFillmentManager, SSRHandler } from '../../../ecommerce/modules/fullfillment';

export const FooterFullFillment = async ({ locale }: { locale: string }) => {
  const t = await getTranslations('footer');
  const result = await SSRHandler.getFulfillmentCenters(
    { take: 6 },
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
    <FulFillmentManager
      locale={locale}
      template={{
        option: 'mini',
        variant: {
          option: 'links',
          props: {
            params: {
              take: 6,
            },
            dataSource: result?.data?.data,
            isSelfFetch: false,
            title: t('locations'),
            isLastSection: true,
          },
        },
      }}
    />
  );
};
