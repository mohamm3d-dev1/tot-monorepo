import { getLocale } from 'next-intl/server';

import { getServerAuthSession } from '@/auth';
import { WishlistManager } from '@/ecommerce/modules/wishlist';

export const WishlistUpdater = async () => {
  const session = await getServerAuthSession();
  const locale = await getLocale();

  if (!session?.isAuthorized) return null;
  else
    return (
      <WishlistManager
        locale={locale}
        template={{
          option: 'provider',
          variant: {
            option: 'wishlistProvider',
            props: {},
          },
        }}
      />
    );
};
