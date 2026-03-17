import { WishlistPage } from './page/variants/wishlistpage';
import { WishListIcon, WishListIconOverlay } from './mini';
import { WishlistProvider } from './provider';

export type WishlistComponentsRegistry = {
  mini: {
    wishlistIconOverlay: typeof WishListIconOverlay;
    wishlistIcon: typeof WishListIcon;
  };
  page: {
    wishlistPage: typeof WishlistPage;
  };
  provider: {
    wishlistProvider: typeof WishlistProvider;
  };
};

export const WishlistUIRegistry: WishlistComponentsRegistry = {
  mini: {
    wishlistIconOverlay: WishListIconOverlay,
    wishlistIcon: WishListIcon,
  },
  page: {
    wishlistPage: WishlistPage,
  },
  provider: {
    wishlistProvider: WishlistProvider,
  },
};
