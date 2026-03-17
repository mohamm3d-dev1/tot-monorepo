import * as Account from "./account/actions";
import * as App from "./app/actions";
import * as Products from "./products/actions";
import * as FulfillmentCenters from "./fulfillment-centers/actions";
import * as Cart from "./cart/actions";
import * as Order from "./order/actions";
import * as Payment from "./payment/actions";
import * as Integration from "./integration/actions";
import * as Coupon from "./coupon/actions";
import * as Menu from "./menu/actions";
import * as Category from "./category/actions";
import * as Store from "./store/actions";
import * as DynamicContent from "./dynamic-content/actions";
import * as Promotion from "./promotion/actions";

export const Actions = {
  products: Products,
  account: Account,
  app: App,
  fulfillmentCenters: FulfillmentCenters,
  cart: Cart,
  order: Order,
  payment: Payment,
  integration: Integration,
  coupon: Coupon,
  menu: Menu,
  category: Category,
  store: Store,
  dynamicContent: DynamicContent,
  promotion: Promotion,
};
