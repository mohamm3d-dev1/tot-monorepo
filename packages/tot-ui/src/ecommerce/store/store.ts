import { create } from "zustand";

import { appAccountSlice } from "./app-user";
import { cartSlice } from "./cart";
import { StoreStates } from "./state";
import { compareSlice } from "./compare";
import { wishlistSlice } from "./wishlist";

export const boundStore = create<StoreStates>()((...a) => ({
  ...appAccountSlice(...a),
  ...cartSlice(...a),
  ...compareSlice(...a),
  ...wishlistSlice(...a),
}));
