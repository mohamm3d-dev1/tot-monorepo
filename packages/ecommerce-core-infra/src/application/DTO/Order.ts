import { IAddressDTO } from './Address';
import { IAuditableDTO } from './AuditableDTO';
import { IDiscountDTO } from './Discount';
import { IDynamicPropertyDTO } from './DynamicProperty';
import { IFeeDetailsDTO } from './FeeDetails';
import { IOperationLogDTO } from './OperationLog';
import { IOrderInPaymentDTO } from './OrderInPayment';
import { IOrderLineItemDTO } from './OrderLineItem';
import { IShipmentDTO } from './Shipment';
import { ITaxDetailDTO } from './TaxDetail';

export interface IOrderDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  rowVersion?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  customerId?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  customerName?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  channelId?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  storeId?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  storeName?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  fulfillmentCenterId?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  fulfillmentCenterName?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  organizationId?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  organizationName?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  employeeId?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  employeeName?: string;
  /**
   * The base shopping cart ID the order was created with
   * @type {string}
   * @memberof IOrderDTO
   */
  shoppingCartId?: string;
  /**
   * This checkbox determines whether the order is a prototype
   * @type {boolean}
   * @memberof IOrderDTO
   */
  isPrototype?: boolean;
  /**
   * The order internal number provided by customer
   * @type {string}
   * @memberof IOrderDTO
   */
  purchaseOrderNumber?: string;
  /**
   * Number of subscription associated with this order
   * @type {string}
   * @memberof IOrderDTO
   */
  subscriptionNumber?: string;
  /**
   * The ID of subscription associated with this order
   * @type {string}
   * @memberof IOrderDTO
   */
  subscriptionId?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  objectType?: string;
  /**
   *
   * @type {Array<IAddressDTO>}
   * @memberof IOrderDTO
   */
  addresses?: Array<IAddressDTO>;
  /**
   *
   * @type {Array<IOrderInPaymentDTO>}
   * @memberof IOrderDTO
   */
  inPayments?: Array<IOrderInPaymentDTO>;
  /**
   *
   * @type {Array<IOrderLineItemDTO>}
   * @memberof IOrderDTO
   */
  items?: Array<IOrderLineItemDTO>;
  /**
   *
   * @type {Array<IShipmentDTO>}
   * @memberof IOrderDTO
   */
  shipments?: Array<IShipmentDTO>;
  /**
   *
   * @type {Array<IFeeDetailsDTO>}
   * @memberof IOrderDTO
   */
  feeDetails?: Array<IFeeDetailsDTO>;
  /**
   *
   * @type {Array<IDiscountDTO>}
   * @memberof IOrderDTO
   */
  discounts?: Array<IDiscountDTO>;
  /**
   * When a discount is applied to the order, the tax calculation has already been applied and is shown in the tax field.
   * Therefore, the discount will not be taking tax into account.
   * For instance, if the cart subtotal is $100, and the tax subtotal is $15, a 10% discount will yield a total of $105 ($100 subtotal – $10 discount + $15 tax).
   * @type {number}
   * @memberof IOrderDTO
   */
  discountAmount?: number;
  /**
   *
   * @type {Array<ITaxDetailDTO>}
   * @memberof IOrderDTO
   */
  taxDetails?: Array<ITaxDetailDTO>;
  /**
   *
   * @type {Array<string>}
   * @memberof IOrderDTO
   */
  scopes?: Array<string>;
  /**
   * Order grand total
   * @type {number}
   * @memberof IOrderDTO
   */
  total?: number;
  /**
   * Amount of the item prices
   * @type {number}
   * @memberof IOrderDTO
   */
  subTotal?: number;
  /**
   * Amount of the item prices with tax
   * @type {number}
   * @memberof IOrderDTO
   */
  subTotalWithTax?: number;
  /**
   * Amount of the item discount total
   * @type {number}
   * @memberof IOrderDTO
   */
  subTotalDiscount?: number;
  /**
   * Amount of the item discount total with tax
   * @type {number}
   * @memberof IOrderDTO
   */
  subTotalDiscountWithTax?: number;
  /**
   * Amount of the item tax total
   * @type {number}
   * @memberof IOrderDTO
   */
  subTotalTaxTotal?: number;
  /**
   * Amount of the shipment total
   * @type {number}
   * @memberof IOrderDTO
   */
  shippingTotal?: number;
  /**
   * Amount of the shipment total with tax
   * @type {number}
   * @memberof IOrderDTO
   */
  shippingTotalWithTax?: number;
  /**
   * Amount of the shipment prices
   * @type {number}
   * @memberof IOrderDTO
   */
  shippingSubTotal?: number;
  /**
   * Amount of the shipment prices with tax
   * @type {number}
   * @memberof IOrderDTO
   */
  shippingSubTotalWithTax?: number;
  /**
   * Amount of the shipment discount amounts
   * @type {number}
   * @memberof IOrderDTO
   */
  shippingDiscountTotal?: number;
  /**
   * Amount of the shipment discount amounts with tax
   * @type {number}
   * @memberof IOrderDTO
   */
  shippingDiscountTotalWithTax?: number;
  /**
   * Reserved for future needs
   * @type {number}
   * @memberof IOrderDTO
   */
  shippingTaxTotal?: number;
  /**
   * Amount of the payments totals
   * @type {number}
   * @memberof IOrderDTO
   */
  paymentTotal?: number;
  /**
   * Amount of the payment totals with tax
   * @type {number}
   * @memberof IOrderDTO
   */
  paymentTotalWithTax?: number;
  /**
   * Amount of the payment prices
   * @type {number}
   * @memberof IOrderDTO
   */
  paymentSubTotal?: number;
  /**
   * Amount of the payment prices with tax
   * @type {number}
   * @memberof IOrderDTO
   */
  paymentSubTotalWithTax?: number;
  /**
   * Amount of the payments discount amounts
   * @type {number}
   * @memberof IOrderDTO
   */
  paymentDiscountTotal?: number;
  /**
   * Amount of the payment discount amounts with tax
   * @type {number}
   * @memberof IOrderDTO
   */
  paymentDiscountTotalWithTax?: number;
  /**
   * Reserved for future needs
   * @type {number}
   * @memberof IOrderDTO
   */
  paymentTaxTotal?: number;
  /**
   * Amount of the discount amounts of items, shipments and payments, and the order discount amount
   * @type {number}
   * @memberof IOrderDTO
   */
  discountTotal?: number;
  /**
   * Amount of the discount amounts with tax of items, shipments and payments, and the order discount amount with tax
   * @type {number}
   * @memberof IOrderDTO
   */
  discountTotalWithTax?: number;
  /**
   * Any extra fees applied to the order. This value comes from the cart
   * @type {number}
   * @memberof IOrderDTO
   */
  fee?: number;
  /**
   * Order fee with applied tax factor
   * @type {number}
   * @memberof IOrderDTO
   */
  feeWithTax?: number;
  /**
   * Amount of the order fee, as well as any item, shipment, and payment fees
   * @type {number}
   * @memberof IOrderDTO
   */
  feeTotal?: number;
  /**
   * Total fee with applied tax factor
   * @type {number}
   * @memberof IOrderDTO
   */
  feeTotalWithTax?: number;
  /**
   * Reserved for future needs
   * @type {number}
   * @memberof IOrderDTO
   */
  handlingTotal?: number;
  /**
   * Reserved for future needs
   * @type {number}
   * @memberof IOrderDTO
   */
  handlingTotalWithTax?: number;
  /**
   * Tax category or type
   * @type {string}
   * @memberof IOrderDTO
   */
  taxType?: string;
  /**
   * Amount of tax totals for items, shipments, and payments without the order discount amount with tax factor applied
   * @type {number}
   * @memberof IOrderDTO
   */
  taxTotal?: number;
  /**
   *
   * @type {number}
   * @memberof IOrderDTO
   */
  taxPercentRate?: number;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  languageCode?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  operationType?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  parentOperationId?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  number?: string;
  /**
   *
   * @type {boolean}
   * @memberof IOrderDTO
   */
  isApproved?: boolean;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  status?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  comment?: string;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  currency?: string;
  /**
   *
   * @type {number}
   * @memberof IOrderDTO
   */
  sum?: number;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  outerId?: string;
  /**
   * For system use to handle canellation flow
   * @type {'Undefined' | 'Requested' | 'Completed'}
   * @memberof IOrderDTO
   */
  cancelledState?: 'Undefined' | 'Requested' | 'Completed';
  /**
   * Used by payment provides to indicate that cancellation operation has completed
   * @type {boolean}
   * @memberof IOrderDTO
   */
  isCancelled?: boolean;
  /**
   *
   * @type {Date}
   * @memberof IOrderDTO
   */
  cancelledDate?: Date;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  cancelReason?: string;
  /**
   *
   * @type {Array<IDynamicPropertyDTO>}
   * @memberof IOrderDTO
   */
  dynamicProperties?: Array<IDynamicPropertyDTO>;
  /**
   *
   * @type {Array<IOperationLogDTO>}
   * @memberof IOrderDTO
   */
  operationsLog?: Array<IOperationLogDTO>;
  /**
   *
   * @type {string}
   * @memberof IOrderDTO
   */
  id?: string;
  /**
   *
   * @type {Array<IOperationDTO>}
   * @memberof IOrderDTO
   */
  childrenOperations?: Array<IOrderInPaymentDTO | IShipmentDTO>;
}
