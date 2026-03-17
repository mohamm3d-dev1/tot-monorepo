import {
  AddItemToCartBtn,
  AddToCartButtonIcon,
  ChangeQuantityProduct,
  RemoveItemFromCartButton,
} from './blocks';
import { BuyProduct } from './blocks/BuyProduct';
import { ChangeQuantityBtn } from './blocks/ChangeQuantityBtn';
import { CalendarDeliveryDate } from './mini/variants/CalendarDeliveryDate';
import { CartHeaderMini } from './mini/variants/CartHeaderMini';
import { CartSheetSidebar } from './mini/variants/CartSheetSidebar';
import { CartDrawerUI } from './mini/variants/Drawer';
import { CartPage } from './page';

export type CartComponentsRegistry = {
  mini: {
    drawer: typeof CartDrawerUI;
    removeItemButton: typeof RemoveItemFromCartButton;
    changeQuantityButton: typeof ChangeQuantityBtn;
    addItemButton: typeof AddItemToCartBtn;
    cartMiniHeader: typeof CartHeaderMini;
    buyProductNow: typeof BuyProduct;
    cartSheetSidebar: typeof CartSheetSidebar;
    calendarDelivery: typeof CalendarDeliveryDate;
    changeQuantityProduct: typeof ChangeQuantityProduct;
    addToCartIcon: typeof AddToCartButtonIcon;
  };
  page: {
    cartPage: typeof CartPage;
  };
};

export const CartUIRegistry: CartComponentsRegistry = {
  mini: {
    drawer: CartDrawerUI,
    removeItemButton: RemoveItemFromCartButton,
    changeQuantityButton: ChangeQuantityBtn,
    addItemButton: AddItemToCartBtn,
    cartMiniHeader: CartHeaderMini,
    buyProductNow: BuyProduct,
    cartSheetSidebar: CartSheetSidebar,
    calendarDelivery: CalendarDeliveryDate,
    changeQuantityProduct: ChangeQuantityProduct,
    addToCartIcon: AddToCartButtonIcon,
  },
  page: {
    cartPage: CartPage,
  },
};
