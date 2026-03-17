import {
  initialValues as AccountInitialValues,
  type AppAccountState,
} from "./app-user";
import { initialValues as CartInitialValues, type CartState } from "./cart";
import {
  initialValues as CompareInitialValues,
  type CompareState,
} from "./compare";
import {
  initialValues as WishlistInitialValues,
  type WishlistState,
} from "./wishlist";

const withCompare =
  process.env.NEXT_PUBLIC_WITH_COMPARE === "false" ? false : true;
export type StoreStates = AppAccountState &
  CartState &
  CompareState &
  WishlistState;
export const StoreInitialValues = {
  ...AccountInitialValues,
  ...CartInitialValues,
  ...CompareInitialValues,
  ...WishlistInitialValues,
};
