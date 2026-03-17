import { StateCreator } from "zustand";

import type { WishlistState } from "./state";
import { initialValues } from "./state";

export const wishlistSlice: StateCreator<WishlistState> = (set, get) => ({
  wishlist: {
    ...initialValues.wishlist,

    changeDefaultWishlist: (action) =>
      set((state) => ({
        wishlist: { ...state.wishlist, default: action, isLoaded: true },
      })),
  },
});
