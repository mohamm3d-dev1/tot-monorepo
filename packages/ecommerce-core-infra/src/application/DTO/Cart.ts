import { IAddressDTO } from './Address';
import { IAuditableDTO } from './AuditableDTO';
import { ICartLineItemDTO } from './CartLineItem';
import { ICartShipmentDTO } from './CartShipment';
import { IDiscountDTO } from './Discount';
import { IDynamicPropertyDTO } from './DynamicProperty';
import { IPaymentDTO } from './Payment';
import { ITaxDetailDTO } from './TaxDetail';

export interface ICartDTO extends IAuditableDTO {
  name?: string;

  storeId?: string;

  channelId?: string;

  fulfillmentCenterId?: string;

  fulfillmentCenterName?: string;

  isAnonymous?: boolean;

  customerId?: string;

  customerName?: string;

  organizationId?: string;

  currency?: string;

  languageCode?: string;

  taxIncluded?: boolean;

  isRecuring?: boolean;

  comment?: string;

  status?: string;

  purchaseOrderNumber?: string;

  weightUnit?: string;

  weight?: number;

  validationType?: string;

  type?: string;

  volumetricWeight?: number;

  total?: number;

  subTotal?: number;

  subTotalWithTax?: number;

  subTotalDiscount?: number;

  subTotalDiscountWithTax?: number;

  shippingTotal?: number;

  shippingTotalWithTax?: number;

  shippingSubTotal?: number;

  shippingSubTotalWithTax?: number;

  shippingDiscountTotal?: number;

  shippingDiscountTotalWithTax?: number;

  paymentTotal?: number;

  paymentTotalWithTax?: number;

  paymentSubTotal?: number;

  paymentSubTotalWithTax?: number;

  paymentDiscountTotal?: number;

  paymentDiscountTotalWithTax?: number;

  handlingTotal?: number;

  handlingTotalWithTax?: number;

  discountAmount?: number;

  discountAmountWithTax?: number;

  discountTotal?: number;

  discountTotalWithTax?: number;

  fee?: number;

  feeWithTax?: number;

  feeTotal?: number;

  feeTotalWithTax?: number;

  addresses?: Array<IAddressDTO>;

  items?: Array<ICartLineItemDTO>;

  payments?: Array<IPaymentDTO>;

  shipments?: Array<ICartShipmentDTO>;

  coupons?: Array<string>;

  coupon?: string;

  discounts?: Array<IDiscountDTO>;

  taxType?: string;

  taxTotal?: number;

  taxPercentRate?: number;

  taxDetails?: Array<ITaxDetailDTO>;

  objectType?: string;

  dynamicProperties?: Array<IDynamicPropertyDTO>;

  id: string;
}
