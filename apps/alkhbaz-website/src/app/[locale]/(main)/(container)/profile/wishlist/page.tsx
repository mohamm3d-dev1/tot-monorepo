import { WishListSkeleton } from '@/common';
import { SsrWishlist } from '@/modules';
import { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Wishlist',
  description: 'Wishlist',
};
const Page = async ({ params }: { params: Promise<{ locale: string }> }) => {
  const locale = (await params).locale;
  return (
    <Suspense fallback={<WishListSkeleton />}>
      <SsrWishlist locale={locale} />
    </Suspense>
  );
};

export default Page;
