import { Metadata } from 'next';

import { Checkout } from '@/modules';

export const metadata: Metadata = {
  title: 'Checkout',
  description: 'Checkout',
};

const Page = async ({ params }: { params: Promise<{ locale: string; page?: string }> }) => {
  const { locale, page } = await params;

  return <Checkout.SSR.Checkout page={page?.at(-1) || 'address'} locale={locale} />;
};

export default Page;
