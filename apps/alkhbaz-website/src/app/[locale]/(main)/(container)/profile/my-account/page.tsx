import { Suspense } from 'react';
import { Metadata } from 'next';
import { SsrAddresses, SsrMyAccount } from '@/modules';
import { AccountCardContainerSkeleton, AccountInfoSkeleton } from '@/common';

export const metadata: Metadata = {
  title: 'My Account',
  description: 'My Account',
};
const Page = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const locale = (await params).locale as 'ar' | 'en';
  return (
    <>
      <Suspense fallback={<AccountInfoSkeleton />}>
        <SsrMyAccount locale={locale} />
      </Suspense>
      <Suspense fallback={<AccountCardContainerSkeleton />}>
        <SsrAddresses locale={locale} />
      </Suspense>
    </>
  );
};

export default Page;
