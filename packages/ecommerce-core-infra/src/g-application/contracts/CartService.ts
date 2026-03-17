import { IRepositories } from '../../g-domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class ICartService extends IBaseService<IRepositories.ICartRepository> {
  protected defaultCartName = 'DefaultCart';
  protected cartType = 'shopping-cart';

  abstract getOrCreateCart(
    type?: Models.CartQueryTypes,
    inInventory?: string | undefined,
    cartName?: string,
    userId?: string,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract refreshCart(
    cartId: string,
    type?: Models.CartQueryTypes,
    inInventory?: string | undefined,
    cartName?: string,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract refreshDefaultCart(
    type?: Models.CartQueryTypes,
    inInventory?: string | undefined,
    cartName?: string,
    cartId?: string,
    userId?: string,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract getOrCreateGroupedProductsCart(
    inInventory?: string | undefined,
    cartName?: string,
  ): Promise<Result<DTO.IGroupedProductsCartDTO>>;

  abstract clearCart(
    cartId: string,
    inInventory?: string | undefined,
    type?: Models.CartQueryTypes,
    cartName?: string,
    userId?: string,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract removeCart(cartId: string): Promise<Result<boolean>>;

  abstract addItemToCart(
    /** Product ID */
    productId: string,
    /** Quantity */
    quantity: number,
    cartId: string,
    inInventory?: string | undefined,
    type?: Models.CartQueryTypes,
    cartName?: string,
    /** Comment */
    comment?: string,
    userId?: string | undefined,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract updateCartDynamicProperties(
    dynamicProperties: Array<Models.InputDynamicPropertyValueType>,
    cartId: string,
    cartName?: string,
    cartType?: string,
  ): Promise<Result<Partial<DTO.ICartDTO>>>;

  abstract updateCartDeliveryDate(
    value: any,
    name: string,
    cartId: string,
    cartName?: string,
    cartType?: string,
    inInventory?: string | undefined,
    userId?: string,
    type?: Models.CartQueryTypes,
  ): Promise<Result<Partial<DTO.ICartDTO>>>;

  abstract updateCartIsPreBooking(
    value: any,
    name: string,
    cartId: string,
    cartName?: string,
    cartType?: string,
    inInventory?: string | undefined,
    userId?: string,
    type?: Models.CartQueryTypes,
  ): Promise<Result<Partial<DTO.ICartDTO>>>;

  abstract updateCartOrderSource(
    value: any,
    name: string,
    cartId: string,
    cartName?: string,
    cartType?: string,
    inInventory?: string | undefined,
    userId?: string,
    type?: Models.CartQueryTypes,
  ): Promise<Result<Partial<DTO.ICartDTO>>>;

  abstract changeCartItemQuantity(
    /** Line item Id */
    lineItemId: string,
    /** Quantity */
    quantity: number,
    cartId: string,
    inInventory?: string | undefined,
    type?: Models.CartQueryTypes,
    cartName?: string,
    userId?: string,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract addOrUpdateDefaultCartShipment(
    cartId: string,
    /** Shipment */
    shipment: Models.InputShipmentFormattedAddressType,
    inInventory?: string | undefined,
    type?: Models.CartQueryTypes,
    cartName?: string,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract addOrUpdateCartShipment(
    cartId: string,
    /** Shipment */
    shipment: Models.InputShipmentType,
    inInventory?: string | undefined,
    type?: Models.CartQueryTypes,
    cartName?: string,
    userId?: string,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract clearDefaultCartShipments(
    inInventory?: string | undefined,
    type?: Models.CartQueryTypes,
    cartName?: string,
    userId?: string,
    cartId?: string,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract addOrUpdateDefaultCartPayment(
    cartId: string,
    /** Payment */
    payment: Models.InputPaymentFormattedAddressType,
    inInventory?: string | undefined,
    type?: Models.CartQueryTypes,
    cartName?: string,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract addOrUpdateCartPayment(
    cartId: string,
    /** Payment */
    payment: Models.InputPaymentType,
    inInventory?: string | undefined,
    type?: Models.CartQueryTypes,
    cartName?: string,
    userId?: string,
    cartType?: string,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract removeCartItem(
    lineItemId: string,
    cartId: string,
    inInventory?: string | undefined,
    type?: Models.CartQueryTypes,
    cartName?: string,
    userId?: string,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract mergeCart(
    cartId: string,
    secondCartId: string,
    inInventory?: string | undefined,
    type?: Models.CartQueryTypes,
    cartName?: string,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract createOrderFromCart(cartId: string): Promise<Result<DTO.IInvoiceDTO>>;

  abstract mergeCartItemsByProductSKUs(
    cartId: string,
    items: Array<{ lineItemId: string; productName: string; productSku: string; quantity: number }>,
    originalItems: Array<{ lineItemId: string; productName: string; productSku: string; quantity: number }>,
    type?: Models.CartQueryTypes,
    inInventory?: string | undefined,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract clearPayments(
    cartId: string,
    cartType?: string,
    inInventory?: string | undefined,
    type?: Models.CartQueryTypes,
    cartName?: string,
    userId?: string,
  ): Promise<Result<DTO.ICartDTO>>;

  abstract addOrUpdateCartComment(
    comment: string,
    cartId: string,
    cartType?: string,
    inInventory?: string | undefined,
    type?: Models.CartQueryTypes,
    cartName?: string,
    userId?: string,
    storeId?: string
  ): Promise<Result<DTO.ICartDTO>>;
}
