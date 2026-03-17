import { AuditableEntity } from './AuditableEntity';
import { Discount } from './Discount';
import { DynamicProperty } from './DynamicProperty';
import { TaxDetail } from './TaxDetail';

export type CartLineItem = AuditableEntity & {
  productId?: string;

  catalogId?: string;

  categoryId?: string;

  sku?: string;

  productType?: string;

  name?: string;

  quantity?: number;

  fulfillmentCenterId?: string;

  fulfillmentCenterName?: string;

  fulfillmentLocationCode?: string;

  shipmentMethodCode?: string;

  requiredShipping?: boolean;

  thumbnailImageUrl?: string;

  imageUrl?: string;

  isGift?: boolean;

  isRejected?: boolean;

  currency?: string;

  languageCode?: string;

  note?: string;

  isReccuring?: boolean;

  taxIncluded?: boolean;

  volumetricWeight?: number;

  weightUnit?: string;

  weight?: number;

  measureUnit?: string;

  height?: number;

  length?: number;

  width?: number;

  validationType?: string;

  isReadOnly?: boolean;

  priceId?: string;

  listPrice?: number;

  listPriceWithTax?: number;

  salePrice?: number;

  salePriceWithTax?: number;

  placedPrice?: number;

  placedPriceWithTax?: number;

  extendedPrice?: number;

  extendedPriceWithTax?: number;

  discountAmount?: number;

  discountAmountWithTax?: number;

  discountTotal?: number;

  discountTotalWithTax?: number;

  fee?: number;

  feeWithTax?: number;

  vendorId?: string;

  discounts?: Array<Discount>;

  taxType?: string;

  taxTotal?: number;

  taxPercentRate?: number;

  taxDetails?: Array<TaxDetail>;

  objectType?: string;

  dynamicProperties?: Array<DynamicProperty>;

  id?: string;
};
