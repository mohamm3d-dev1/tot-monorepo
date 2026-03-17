import { IAuditableDTO } from './AuditableDTO';
import { ICartLineItemDTO } from './CartLineItem';

export interface ICartShipmentItemDTO extends IAuditableDTO {
  lineItemId?: string;

  lineItem?: ICartLineItemDTO;

  barCode?: string;

  quantity?: number;

  id?: string;
}
