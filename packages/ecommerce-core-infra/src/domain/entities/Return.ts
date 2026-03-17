import { AuditableEntity } from './AuditableEntity';

import { Order } from './Order';

type lineItem = AuditableEntity & {
  returnId: string;
  orderLineItemId: string;
  quantity: number;
  availableQuantity: number;
  price: number;
  reason: string;
  id: string;
};

export type Return = AuditableEntity & {
  number: string;
  orderId: string;
  status: string;
  order: Order;
  lineItems: Array<lineItem>;
  resolution: string;
  id: string;
};
