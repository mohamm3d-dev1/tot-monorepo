import { getTranslations } from 'next-intl/server';

import { Actions, env } from '@tot/core';
import { Breadcrumb, TermsAndConditions } from '@/common';
import { Link, redirect } from '@/i18n/navigation';

import { CheckoutCalender, CheckoutSummary } from '../csr';
import { CheckoutHeader } from '../csr/CheckoutHeader';
import { CheckoutStepContent } from './CheckoutStepContent';
import { loadDataJson } from '@/libs';

export const Checkout = async ({ locale, page }: { locale: string; page: string }) => {
  const {
    data: res,
    serverError,
    validationErrors,
  } = (await Actions.graph.cart.getOrCreateDefaultCart('full')) ?? {};
  if (serverError || validationErrors || !res?.data) redirect({ href: '/500', locale });
  else {
    const t = await getTranslations('checkout');
    const [footerData] = await loadDataJson<any>(['footer.json']);
    const items = [
      {
        title: t('homeBread'),
        url: '/',
        active: false,
      },
      {
        title: t('cart'),
        url: '/cart',
        active: false,
      },
      {
        title: t('checkout'),
        url: '',
        active: true,
      },
    ];

    return (
      <>
        <div className='grid grid-cols-12 gap-4 container mt-5'>
          <div className='col-span-12'>
            <Breadcrumb linkTag={Link} items={items} />
            <CheckoutHeader page={page} t={t} />
          </div>
          <div className='col-span-12 md:col-span-8'>
            <CheckoutStepContent
              cart={res.data}
              page={page}
              storeId={env.STORE_ID}
              locale={locale}
            />
            <div className='w-full hidden md:flex'>
              <TermsAndConditions data={footerData[locale as 'ar' | 'en'].termsAndConditions} />
            </div>
          </div>
          <div className='col-span-12 md:col-span-4'>
            <CheckoutCalender cart={res.data} deliveryDate={env.DP_DELIVERY_DATE_NAME} />
            <CheckoutSummary
              cart={res.data}
              locale={locale}
              page={page}
              deliveryDate={env.DP_DELIVERY_DATE_NAME}
            />
          </div>
        </div>
        <div className='w-full flex md:hidden col-span-12'>
          <TermsAndConditions data={footerData[locale as 'ar' | 'en'].termsAndConditions} />
        </div>
      </>
    );
  }
};
