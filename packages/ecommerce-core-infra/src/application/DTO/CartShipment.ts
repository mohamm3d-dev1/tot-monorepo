import { IAddressDTO } from './Address';
import { IAuditableDTO } from './AuditableDTO';
import { ICartShipmentItemDTO } from './CartShipmentItem';
import { IDiscountDTO } from './Discount';
import { IDynamicPropertyDTO } from './DynamicProperty';
import { ITaxDetailDTO } from './TaxDetail';

export interface ICartShipmentDTO extends IAuditableDTO {
  shipmentMethodCode?: string;

  shipmentMethodOption?: string;

  fulfillmentCenterId?: string;

  fulfillmentCenterName?: string;

  warehouseLocation?: string;

  currency?: string;

  volumetricWeight?: number;

  weightUnit?: string;

  weight?: number;

  measureUnit?: string;

  height?: number;

  length?: number;

  width?: number;

  price?: number;

  priceWithTax?: number;

  total?: number;

  totalWithTax?: number;

  discountAmount?: number;

  discountAmountWithTax?: number;

  fee?: number;

  feeWithTax?: number;

  vendorId?: string;

  comment?: string;

  taxType?: string;

  taxTotal?: number;

  taxPercentRate?: number;

  deliveryAddress?: IAddressDTO;

  items?: Array<ICartShipmentItemDTO>;

  discounts: Array<IDiscountDTO>;

  taxDetails?: Array<ITaxDetailDTO>;

  objectType?: string;

  dynamicProperties?: Array<IDynamicPropertyDTO>;

  id?: string;
}
