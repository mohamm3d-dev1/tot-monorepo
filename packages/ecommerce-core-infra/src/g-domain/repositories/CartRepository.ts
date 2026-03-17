import {
  CartType,
  InputShipmentType,
  InputPaymentType,
  CustomerOrderType,
  BulkCartType,
  InputNewBulkItemType,
  InputDynamicPropertyValueType,
} from '../entities';
import { Result,CartQueryTypes } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface ICartRepository extends IEntityBaseRepository {
  getOrCreateCart: (
    type: CartQueryTypes,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
    userId?: string,
  ) => Promise<Result<CartType>>;

  refreshCart: (
    type: CartQueryTypes,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
    cartId?: string,
    userId?: string,
  ) => Promise<Result<CartType>>;

  clearCart: (
    type: CartQueryTypes,
    cartId: string,
    cartName?: string,
    cartType?: string,
    fulfillmentCenterId?: string,
    userId?: string,
  ) => Promise<Result<CartType>>;

  removeCart: (cartId: string) => Promise<Result<boolean>>;

  addItemToCart: (
    type: CartQueryTypes,
    /** Product ID */
    productId: string,
    /** Quantity */
    quantity: number,
    cartId: string,
    cartName: string,
    cartType: string,
    /** Price */
    price?: number,
    /** Comment */
    comment?: string,
    dynamicProperties?: Array<{
      /** Culture name ("en-US") for multilingual property */ cultureName?: string;
      /** Language ("en-US") for multilingual property */
      locale?: string;
      /** Dynamic property name */
      name: string;
      /** Dynamic property value. ID must be passed for dictionary item */
      value?: any;
    }>,
    fulfillmentCenterId?: string,
    userId?: string | undefined,
  ) => Promise<Result<CartType>>;

  addBulkItemsCart: (
    type: CartQueryTypes,
    cartId: string,
    cartItems: Array<InputNewBulkItemType>,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
  ) => Promise<Result<BulkCartType>>;

  changeCartItemQuantity: (
    type: CartQueryTypes,
    /** Line item Id */
    lineItemId: string,
    /** Quantity */
    quantity: number,
    cartId: string,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
    userId?: string,
  ) => Promise<Result<CartType>>;

  updateCartDynamicProperties: (
    dynamicProperties: Array<InputDynamicPropertyValueType>,
    cartId: string,
    cartName?: string,
    cartType?: string,
    fulfillmentCenterId?: string,
    userId?: string,
    type?: CartQueryTypes,
  ) => Promise<Result<Partial<CartType>>>;

  addOrUpdateCartShipment: (
    type: CartQueryTypes,
    cartId: string,
    /** Shipment */
    shipment: InputShipmentType,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
    userId?: string,
  ) => Promise<Result<CartType>>;

  clearShipments: (
    type: CartQueryTypes,
    cartId?: string,
    cartName?: string,
    cartType?: string,
    fulfillmentCenterId?: string,
    userId?: string,
  ) => Promise<Result<CartType>>;

  addOrUpdateCartPayment: (
    type: CartQueryTypes,
    cartId: string,
    /** Payment */
    payment: InputPaymentType,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
    userId?: string,
  ) => Promise<Result<CartType>>;

  removeCartItem: (
    type: CartQueryTypes,
    lineItemId: string,
    cartId: string,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
    userId?: string,
  ) => Promise<Result<CartType>>;

  removeCartItems: (
    type: CartQueryTypes,
    cartId: string,
    lineItemIds: Array<string>,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
  ) => Promise<Result<CartType>>;

  mergeCart: (
    type: CartQueryTypes,
    cartId: string,
    secondCartId: string,
    cartName: string,
    cartType: string,
    fulfillmentCenterId?: string,
  ) => Promise<Result<CartType>>;

  createOrderFromCart: (cartId: string) => Promise<Result<CustomerOrderType>>;

  clearPayments: (
    cartId?: string,
    cartName?: string,
    cartType?: string,
    fulfillmentCenterId?: string,
    userId?: string,
    type?: CartQueryTypes,
    storeId?: string,
  ) => Promise<Result<Partial<CartType>>>;

  addOrUpdateCartComment:(
    comment: string,
    cartId?: string,
    cartName?: string,
    cartType?: string,
    fulfillmentCenterId?: string,
    userId?: string,
    type?: CartQueryTypes,
    storeId?: string,
  ) => Promise<Result<Partial<CartType>>>;
}
