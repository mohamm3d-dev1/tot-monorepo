import { AuditableEntity } from './AuditableEntity';
import { CartLineItem } from './CartLineItem';

export type CartShipmentItem = AuditableEntity & {
  lineItemId?: string;

  lineItem?: CartLineItem;

  barCode?: string;

  quantity?: number;

  id?: string;
};
