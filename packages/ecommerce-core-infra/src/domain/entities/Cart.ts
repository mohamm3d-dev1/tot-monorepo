import { Address } from "./Address";
import { AuditableEntity } from "./AuditableEntity";
import { CartLineItem } from "./CartLineItem";
import { CartShipment } from "./CartShipment";
import { Discount } from "./Discount";
import { DynamicProperty } from "./DynamicProperty";
import { GiftItemType } from "./GiftItemType";
import { Payment } from "./Payment";
import { TaxDetail } from "./TaxDetail";

export type Cart = AuditableEntity & {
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

  addresses?: Array<Address>;

  items?: Array<CartLineItem>;

  payments?: Array<Payment>;

  shipments?: Array<CartShipment>;

  coupons?: Array<string>;

  coupon?: string;

  discounts?: Array<Discount>;

  taxType?: string;

  taxTotal?: number;

  taxPercentRate?: number;

  taxDetails?: Array<TaxDetail>;

  objectType?: string;

  dynamicProperties?: Array<DynamicProperty>;

  id: string;

  availableGifts?: Array<GiftItemType>;

  gifts?: Array<GiftItemType>;
};
