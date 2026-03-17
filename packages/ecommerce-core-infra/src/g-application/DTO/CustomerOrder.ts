import {
  IDynamicPropertyValueTypeDTO,
  IAddressDTO,
  ILineItemTypeDTO,
  ICurrencyTypeDTO,
  IMoneyTypeDTO,
  IShipmentTypeDTO,
  IPaymentMethodTypeDTO,
  IVendorDTO,
  IInPaymentMethodTypeDTO,
} from './index';

export interface IPaymentInTypeDTO {
  gatewayCode?: string;
  id?: string;
  isApproved?: boolean;
  number?: string;
  customerId?: string;
  createdDate?: Date;
  isCancelled?: boolean;
  objectType?: string;
  operationType?: string;
  authorizedDate?: Date;
  cancelReason?: string;
  cancelledDate?: Date;
  capturedDate?: Date;
  comment?: string;
  createdBy?: string;
  customerName?: string;
  incomingDate?: Date;
  modifiedBy?: string;
  modifiedDate?: Date;
  orderId?: string;
  organizationId?: string;
  organizationName?: string;
  outerId?: string;
  parentOperationId?: string;
  purpose?: string;
  status?: string;
  voidedDate?: Date;
  price?: IMoneyTypeDTO;
  sum?: IMoneyTypeDTO;
  tax?: IMoneyTypeDTO;
  order: ICustomerOrderDTO;
  billingAddress?: IAddressDTO;
  currency?: ICurrencyTypeDTO;
  /** Customer order Payment dynamic property values */
  dynamicProperties?: Array<IDynamicPropertyValueTypeDTO>;
  paymentMethod?: IInPaymentMethodTypeDTO;
  vendor?: IVendorDTO;
}

export interface ICustomerOrderDTO {
  createdDate: Date;
  currency?: ICurrencyTypeDTO;
  customerName?: string;
  inPayments: Array<IPaymentInTypeDTO>;
  id: string;
  isApproved: boolean;
  isCancelled: boolean;
  items: Array<ILineItemTypeDTO>;
  comment?: string;
  number: string;
  purchaseOrderNumber?: string;
  shipments?: Array<IShipmentTypeDTO>;
  status?: string;
  shippingTotal?: IMoneyTypeDTO;
  subTotal?: IMoneyTypeDTO;
  taxTotal?: IMoneyTypeDTO;
  discountAmount?: IMoneyTypeDTO;
  discountTotal?: IMoneyTypeDTO;
  discountTotalWithTax?: IMoneyTypeDTO;
  total?: IMoneyTypeDTO;
  modifiedDate: Date;
}
