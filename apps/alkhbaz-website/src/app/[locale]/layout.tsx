import { ReactNode } from 'react';
import { CartDataUpdater, cn, Loader, PaymentGatewaysScriptAssets, Sonner } from '@tot/ui';
import { Almarai } from 'next/font/google';
import { notFound } from 'next/navigation';
import { hasLocale, NextIntlClientProvider } from 'next-intl';

import AuthProvider from '../../AuthProvider';
import { AnonymousSessionProvider, WishlistUpdater, AnalyticsManager } from '@/common';
import { routing } from '@/i18n/routing';
import '@style';

const almarai = Almarai({
  subsets: ['latin'],
  variable: '--font-almarai',
  weight: ['400', '700', '300', '800'],
});
type Props = {
  children: ReactNode;
  params: Promise<{ locale: string; path?: string }>;
};

export default async function RootLayout(props: Props) {
  const { params, children } = props;
  const locale = (await params).locale;
  if (!hasLocale(routing?.locales, locale)) {
    notFound();
  } else
    return (
      <html
        lang={locale}
        dir={locale === 'en' ? 'ltr' : 'rtl'}
        data-layout-dir={locale === 'en' ? 'ltr' : 'rtl'}
        data-preloader='disable'
        suppressHydrationWarning
      >
        <body
          dir={locale === 'en' ? 'ltr' : 'rtl'}
          className={cn(' flex flex-col min-h-screen [&>main]:flex-1', almarai.className)}
        >
          <PaymentGatewaysScriptAssets />
          <NextIntlClientProvider>
            <Loader option='spinner' />
            <AuthProvider>
              <AnonymousSessionProvider>
                <CartDataUpdater />
                <WishlistUpdater />
              </AnonymousSessionProvider>
              <Sonner />
              {children}
            </AuthProvider>
          </NextIntlClientProvider>
          <AnalyticsManager>
            <></>
          </AnalyticsManager>
        </body>
      </html>
    );
}
