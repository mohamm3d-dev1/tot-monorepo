import { Address } from './Address';
import { AuditableEntity } from './AuditableEntity';
import { Discount } from './Discount';
import { DynamicProperty } from './DynamicProperty';
import { FeeDetails } from './FeeDetails';
import { OperationLog } from './OperationLog';
import { OrderInPayment } from './OrderInPayment';
import { OrderLineItem } from './OrderLineItem';
import { Shipment } from './Shipment';
import { TaxDetail } from './TaxDetail';

export type Order = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Order
   */
  rowVersion?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  customerId?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  customerName?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  channelId?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  storeId?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  storeName?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  fulfillmentCenterId?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  fulfillmentCenterName?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  organizationId?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  organizationName?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  employeeId?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  employeeName?: string;
  /**
   * The base shopping cart ID the order was created with
   * @type {string}
   * @memberof Order
   */
  shoppingCartId?: string;
  /**
   * This checkbox determines whether the order is a prototype
   * @type {boolean}
   * @memberof Order
   */
  isPrototype?: boolean;
  /**
   * The order internal number provided by customer
   * @type {string}
   * @memberof Order
   */
  purchaseOrderNumber?: string;
  /**
   * Number of subscription associated with this order
   * @type {string}
   * @memberof Order
   */
  subscriptionNumber?: string;
  /**
   * The ID of subscription associated with this order
   * @type {string}
   * @memberof Order
   */
  subscriptionId?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  objectType?: string;
  /**
   *
   * @type {Array<Address>}
   * @memberof Order
   */
  addresses?: Array<Address>;
  /**
   *
   * @type {Array<OrderInPayment>}
   * @memberof Order
   */
  inPayments?: Array<OrderInPayment>;
  /**
   *
   * @type {Array<OrderLineItem>}
   * @memberof Order
   */
  items?: Array<OrderLineItem>;
  /**
   *
   * @type {Array<Shipment>}
   * @memberof Order
   */
  shipments?: Array<Shipment>;
  /**
   *
   * @type {Array<FeeDetails>}
   * @memberof Order
   */
  feeDetails?: Array<FeeDetails>;
  /**
   *
   * @type {Array<Discount>}
   * @memberof Order
   */
  discounts?: Array<Discount>;
  /**
   * When a discount is applied to the order, the tax calculation has already been applied and is shown in the tax field.
   * Therefore, the discount will not be taking tax into account.
   * For instance, if the cart subtotal is $100, and the tax subtotal is $15, a 10% discount will yield a total of $105 ($100 subtotal – $10 discount + $15 tax).
   * @type {number}
   * @memberof Order
   */
  discountAmount?: number;
  /**
   *
   * @type {Array<TaxDetail>}
   * @memberof Order
   */
  taxDetails?: Array<TaxDetail>;
  /**
   *
   * @type {Array<string>}
   * @memberof Order
   */
  scopes?: Array<string>;
  /**
   * Order grand total
   * @type {number}
   * @memberof Order
   */
  total?: number;
  /**
   * Amount of the item prices
   * @type {number}
   * @memberof Order
   */
  subTotal?: number;
  /**
   * Amount of the item prices with tax
   * @type {number}
   * @memberof Order
   */
  subTotalWithTax?: number;
  /**
   * Amount of the item discount total
   * @type {number}
   * @memberof Order
   */
  subTotalDiscount?: number;
  /**
   * Amount of the item discount total with tax
   * @type {number}
   * @memberof Order
   */
  subTotalDiscountWithTax?: number;
  /**
   * Amount of the item tax total
   * @type {number}
   * @memberof Order
   */
  subTotalTaxTotal?: number;
  /**
   * Amount of the shipment total
   * @type {number}
   * @memberof Order
   */
  shippingTotal?: number;
  /**
   * Amount of the shipment total with tax
   * @type {number}
   * @memberof Order
   */
  shippingTotalWithTax?: number;
  /**
   * Amount of the shipment prices
   * @type {number}
   * @memberof Order
   */
  shippingSubTotal?: number;
  /**
   * Amount of the shipment prices with tax
   * @type {number}
   * @memberof Order
   */
  shippingSubTotalWithTax?: number;
  /**
   * Amount of the shipment discount amounts
   * @type {number}
   * @memberof Order
   */
  shippingDiscountTotal?: number;
  /**
   * Amount of the shipment discount amounts with tax
   * @type {number}
   * @memberof Order
   */
  shippingDiscountTotalWithTax?: number;
  /**
   * Reserved for future needs
   * @type {number}
   * @memberof Order
   */
  shippingTaxTotal?: number;
  /**
   * Amount of the payments totals
   * @type {number}
   * @memberof Order
   */
  paymentTotal?: number;
  /**
   * Amount of the payment totals with tax
   * @type {number}
   * @memberof Order
   */
  paymentTotalWithTax?: number;
  /**
   * Amount of the payment prices
   * @type {number}
   * @memberof Order
   */
  paymentSubTotal?: number;
  /**
   * Amount of the payment prices with tax
   * @type {number}
   * @memberof Order
   */
  paymentSubTotalWithTax?: number;
  /**
   * Amount of the payments discount amounts
   * @type {number}
   * @memberof Order
   */
  paymentDiscountTotal?: number;
  /**
   * Amount of the payment discount amounts with tax
   * @type {number}
   * @memberof Order
   */
  paymentDiscountTotalWithTax?: number;
  /**
   * Reserved for future needs
   * @type {number}
   * @memberof Order
   */
  paymentTaxTotal?: number;
  /**
   * Amount of the discount amounts of items, shipments and payments, and the order discount amount
   * @type {number}
   * @memberof Order
   */
  discountTotal?: number;
  /**
   * Amount of the discount amounts with tax of items, shipments and payments, and the order discount amount with tax
   * @type {number}
   * @memberof Order
   */
  discountTotalWithTax?: number;
  /**
   * Any extra fees applied to the order. This value comes from the cart
   * @type {number}
   * @memberof Order
   */
  fee?: number;
  /**
   * Order fee with applied tax factor
   * @type {number}
   * @memberof Order
   */
  feeWithTax?: number;
  /**
   * Amount of the order fee, as well as any item, shipment, and payment fees
   * @type {number}
   * @memberof Order
   */
  feeTotal?: number;
  /**
   * Total fee with applied tax factor
   * @type {number}
   * @memberof Order
   */
  feeTotalWithTax?: number;
  /**
   * Reserved for future needs
   * @type {number}
   * @memberof Order
   */
  handlingTotal?: number;
  /**
   * Reserved for future needs
   * @type {number}
   * @memberof Order
   */
  handlingTotalWithTax?: number;
  /**
   * Tax category or type
   * @type {string}
   * @memberof Order
   */
  taxType?: string;
  /**
   * Amount of tax totals for items, shipments, and payments without the order discount amount with tax factor applied
   * @type {number}
   * @memberof Order
   */
  taxTotal?: number;
  /**
   *
   * @type {number}
   * @memberof Order
   */
  taxPercentRate?: number;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  languageCode?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  operationType?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  parentOperationId?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  number?: string;
  /**
   *
   * @type {boolean}
   * @memberof Order
   */
  isApproved?: boolean;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  status?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  comment?: string;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  currency?: string;
  /**
   *
   * @type {number}
   * @memberof Order
   */
  sum?: number;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  outerId?: string;
  /**
   * For system use to handle canellation flow
   * @type {'Undefined' | 'Requested' | 'Completed'}
   * @memberof Order
   */
  cancelledState?: 'Undefined' | 'Requested' | 'Completed';
  /**
   * Used by payment provides to indicate that cancellation operation has completed
   * @type {boolean}
   * @memberof Order
   */
  isCancelled?: boolean;
  /**
   *
   * @type {Date}
   * @memberof Order
   */
  cancelledDate?: Date;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  cancelReason?: string;
  /**
   *
   * @type {Array<DynamicProperty>}
   * @memberof Order
   */
  dynamicProperties?: Array<DynamicProperty>;
  /**
   *
   * @type {Array<OperationLog>}
   * @memberof Order
   */
  operationsLog?: Array<OperationLog>;
  /**
   *
   * @type {string}
   * @memberof Order
   */
  id?: string;
  /**
   *
   * @type {Array<Operation>}
   * @memberof Order
   */
  childrenOperations?: Array<OrderInPayment | Shipment>;
};
