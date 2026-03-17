import React, { Suspense } from 'react';
import { Metadata } from 'next';
import { SsrOrders } from '@/modules';
import { OrdersSkeleton } from '@/common';

export const metadata: Metadata = {
  title: 'My Orders',
  description: 'My Orders',
};
const Page = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const locale = (await params).locale as 'ar' | 'en';
  return (
    <Suspense fallback={<OrdersSkeleton />}>
      <SsrOrders locale={locale} />
    </Suspense>
  );
};

export default Page;
