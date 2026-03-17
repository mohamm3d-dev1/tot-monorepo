import { IAuditableDTO } from './AuditableDTO';
import { IOrderDTO } from './Order';

interface lineItem extends IAuditableDTO {
  returnId: string;
  orderLineItemId: string;
  quantity: number;
  availableQuantity: number;
  price: number;
  reason: string;
  id: string;
}

export interface IReturnDTO extends IAuditableDTO {
  number: string;
  orderId: string;
  status: string;
  order: IOrderDTO;
  lineItems: Array<lineItem>;
  resolution: string;
  id: string;
}
