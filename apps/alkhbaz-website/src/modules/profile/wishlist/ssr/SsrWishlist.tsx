import { SSRHandlers } from '@/ecommerce/modules/wishlist/lib';
import { env } from '@tot/core';
import { WishlistWrapper } from '../csr';
export const SsrWishlist = async ({ locale }: { locale: string }) => {
  const result = await SSRHandlers.getDefaultWishlist({});

  return (
    <WishlistWrapper
      data={result?.data?.data}
      locale={locale}
      deliveryDate={env.DP_DELIVERY_DATE_NAME}
    />
  );
};
