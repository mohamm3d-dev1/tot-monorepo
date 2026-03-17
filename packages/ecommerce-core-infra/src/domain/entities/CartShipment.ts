import { Address } from './Address';
import { AuditableEntity } from './AuditableEntity';
import { CartShipmentItem } from './CartShipmentItem';
import { Discount } from './Discount';
import { DynamicProperty } from './DynamicProperty';
import { TaxDetail } from './TaxDetail';

export type CartShipment = AuditableEntity & {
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

  deliveryAddress?: Address;

  items?: Array<CartShipmentItem>;

  discounts: Array<Discount>;

  taxDetails?: Array<TaxDetail>;

  objectType?: string;

  dynamicProperties?: Array<DynamicProperty>;

  id?: string;
};
