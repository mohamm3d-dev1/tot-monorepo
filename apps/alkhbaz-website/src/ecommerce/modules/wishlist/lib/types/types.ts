import { Actions } from '@tot/core';
import {
  BaseManagerProps,
  FactoryConfiguration,
  SafeActionCallbackRegistry,
  SafeActionCallbacks,
} from '../../../../shared';
import { WishlistComponentsRegistry } from '../../templates';
export type WishListSafeActionCallbacks<R = unknown, E = unknown> = SafeActionCallbackRegistry<
  R,
  E
> & {
  addWishlistItem: SafeActionCallbacks<R, E>;
  removeWishlistItem: SafeActionCallbacks<R, E>;
  requestDefaultWishlistCb: SafeActionCallbacks<string, E>;
};

export type TWishListItem = {
  listId: string;
  productId: string;
};

export type TAddWishListItem = TWishListItem & {
  quantity?: number;
};

export type TAddWishList = Parameters<typeof Actions.graph.account.addWishlistItem>[0];
export type TRemoveWishList = Parameters<typeof Actions.graph.account.removeProductFromWishlist>[0];

export interface WishlistUIProps {
  addWishListItem: (
    params: TAddWishList,
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<any>;
  removeWishListItem: (
    params: TRemoveWishList,
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<any>;
  requestDefaultWishListCall: (
    callbacks?: SafeActionCallbacks<string, unknown> | undefined,
  ) => Promise<any>;
  isLoading: boolean;
  locale: string;
  wishListId?: string;
}

// ----------------------------------------------
// Combine with specific component props
// ----------------------------------------------
export type WishlistComponentProps<T extends object = object> = WishlistUIProps & T;

// ----------------------------------------------
// Create type-safe configuration definition
// ----------------------------------------------
export type WishlistFactoryConfiguration = FactoryConfiguration<
  keyof WishlistComponentsRegistry,
  WishlistComponentsRegistry,
  WishlistUIProps
>;

// ----------------------------------------------
// Define the factory props (for <ProductFactory />)
// ----------------------------------------------
export interface WishlistFactoryProps {
  config: WishlistFactoryConfiguration;
}

export type WishlistManagerProps = BaseManagerProps<WishlistComponentsRegistry, WishlistUIProps> & {
  locale: string;
  wishListId?: string;
};
