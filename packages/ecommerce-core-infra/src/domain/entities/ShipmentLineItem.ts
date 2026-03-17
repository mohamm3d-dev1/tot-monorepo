import { AuditableEntity } from './AuditableEntity';
import { OrderLineItem } from './OrderLineItem';

export type ShipmentLineItem = AuditableEntity & {
  id: string;
  lineItemId: string;
  lineItem: OrderLineItem;
  barCode?: string;
  quantity: number;
  outerId?: string;
  status?: string;
};
