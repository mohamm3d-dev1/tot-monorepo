export interface WishlistState {
  wishlist: {
    default?: string;
    isLoaded: boolean;
    changeDefaultWishlist: (action: string) => void;
  };
}

export const initialValues: WishlistState = {
  wishlist: {
    default: undefined,
    isLoaded: false,
    changeDefaultWishlist: (action: string) => {},
  },
};
