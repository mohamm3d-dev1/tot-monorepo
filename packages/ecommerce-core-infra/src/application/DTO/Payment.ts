import { IAddressDTO } from './Address';
import { IAuditableDTO } from './AuditableDTO';
import { IDiscountDTO } from './Discount';
import { IDynamicPropertyDTO } from './DynamicProperty';
import { ITaxDetailDTO } from './TaxDetail';

export interface IPaymentDTO extends IAuditableDTO {
  currency?: string;

  paymentGatewayCode?: string;

  amount?: number;

  purpose?: string;

  billingAddress?: IAddressDTO;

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

  discounts?: Array<IDiscountDTO>;

  taxDetails?: Array<ITaxDetailDTO>;

  objectType?: string;

  dynamicProperties?: Array<IDynamicPropertyDTO>;

  outerId?: string;

  id?: string;
}
