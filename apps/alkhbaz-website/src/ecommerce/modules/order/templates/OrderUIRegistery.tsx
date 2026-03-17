import { OrderCustomersPage } from './page/variants';

export type OrderComponentsRegistry = {
  page: {
    orderCustomerPage: typeof OrderCustomersPage;
  };
};

export const OrderUIRegistry: OrderComponentsRegistry = {
  page: {
    orderCustomerPage: OrderCustomersPage,
  },
};
