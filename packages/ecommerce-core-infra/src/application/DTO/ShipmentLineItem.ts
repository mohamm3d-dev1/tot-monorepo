import { IAuditableDTO } from './AuditableDTO';
import { IOrderLineItemDTO } from './OrderLineItem';

export interface IShipmentLineItemDTO extends IAuditableDTO {
  id: string;
  lineItemId: string;
  lineItem: IOrderLineItemDTO;
  barCode?: string;
  quantity: number;
  outerId?: string;
  status?: string;
}
