import { Address } from './Address';
import { AuditableEntity } from './AuditableEntity';
import { Discount } from './Discount';
import { DynamicProperty } from './DynamicProperty';
import { TaxDetail } from './TaxDetail';

export type Payment = AuditableEntity & {
  currency?: string;

  paymentGatewayCode?: string;

  amount?: number;

  purpose?: string;

  billingAddress?: Address;

  price?: number;

  priceWithTax?: number;

  total?: number;

  totalWithTax?: number;

  discountAmount?: number;

  discountAmountWithTax?: number;

  vendorId?: string;

  comment?: string;

  taxType?: string;

  taxTotal?: number;

  taxPercentRate?: number;

  discounts?: Array<Discount>;

  taxDetails?: Array<TaxDetail>;

  objectType?: string;

  dynamicProperties?: Array<DynamicProperty>;

  outerId?: string;

  id?: string;
};
