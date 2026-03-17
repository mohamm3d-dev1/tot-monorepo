'server only';

import { z } from 'zod';

import { GModels } from '../../../../graph';
import { CommonSchemas } from '../common-schemas';

const cartQueryTypes = z.string() as z.ZodType<GModels.CartQueryTypes>;

const getOrCreateCart = z.void().or(cartQueryTypes);
const getOrCreateCartByUserIdAndInventory = z.object({
  userId: z.string({ error: 'User Id field is required' }),
  inInventory: z.optional(z.string({ error: 'Inventory Id field is required' })),
  type: z.optional(cartQueryTypes.default('short')),
});
const refreshDefaultCart = z.void().or(cartQueryTypes);
const refreshDefaultCartWithUserIdAndInventory = z.object({
  userId: z.string({ error: 'User Id field is required' }),
  cartId: z.string({ error: 'Cart Id field is required' }),
  inInventory: z.optional(z.string({ error: 'Inventory Id field is required' })),
  type: z.optional(cartQueryTypes.default('short')),
});
const getOrCreateDefaultGroupedProductsCart = z.void();

const addProductToCart = z.object({
  productId: z.string({ error: 'Product Id field is required' }),
  quantity: z.number({ error: 'Quantity field is required' }).min(1, 'Must be more than 1'),
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('short')),
});

const addProductToCartWithUserIdAndInventory = z.object({
  productId: z.string({ error: 'Product Id field is required' }),
  quantity: z.number({ error: 'Quantity field is required' }).min(1, 'Must be more than 1'),
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('short')),
  userId: z.optional(z.string()),
  inventory: z.optional(z.string()),
});

const changeProductQuantityInCartWithUserIdAndInventory = z.object({
  lineItemId: z.string({ error: 'Line Item Id field is required' }),
  quantity: z.number({ error: 'Quantity field is required' }).min(1, 'Must be more than 1'),
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('short')),
  inventory: z.optional(z.string()),
  userId: z.optional(z.string()),
});

const changeProductQuantityInCart = z.object({
  lineItemId: z.string({ error: 'Line Item Id field is required' }),
  quantity: z.number({ error: 'Quantity field is required' }).min(1, 'Must be more than 1'),
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('short')),
});

const clearCart = z.object({
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('full')),
});

const clearCartWithUserIdAndInventory = z.object({
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('full')),
  inventory: z.optional(z.string()),
  userId: z.optional(z.string()),
});

const removeCartItem = z.object({
  lineItemId: z.string({ error: 'Line Item Id field is required' }),
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('full')),
});

const removeCartItemWithUserIdAndInventory = z.object({
  lineItemId: z.string({ error: 'Line Item Id field is required' }),
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('full')),
  inventory: z.optional(z.string()),
  userId: z.optional(z.string()),
});

const memberAddress = z.object({
  addressType: z.optional(z.number()),
  /** City */
  city: z.string({ error: 'City is required.' }),
  /** Country code */
  countryCode: z.optional(z.string()).default('EGY'),
  /** Country name */
  countryName: z.optional(z.string()).default('Egypt'),
  /** Email */
  email: z.optional(z.string()),
  /** First name */
  firstName: z.optional(z.string()),
  /** Id */
  id: z.optional(z.string()),
  /** Id */
  key: z.optional(z.string()),
  /** Last name */
  lastName: z.optional(z.string()),
  /** Line1 */
  line1: z.optional(z.string()),
  /** Line2 */
  line2: z.optional(z.string()),
  /** Phone */
  phone: z.optional(z.string()),
  /** Postal code */
  postalCode: z.optional(z.string()).default('00202'),
  /** Region id */
  regionId: z.optional(z.string()),
  regionName: z.optional(z.string()),
  /** middleName */
  middleName: z.optional(z.string()),
  /** name */
  name: z.optional(z.string()),
  /** organization */
  organization: z.optional(z.string()),
  /** description */
  description: z.optional(z.string()),
});

const address = memberAddress.extend({
  /** Line1 */
  formattedAddress: z.optional(z.string()),
  address: z.string({ error: 'address is required.' }),
  building: z.string({ error: 'building is required.' }),
  floor: z.string({ error: 'floor is required.' }),
  flat: z.string({ error: 'flat is required.' }),
});

const addOrUpdateDefaultCartShipment = z.object({
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('full')),
  shipment: z.object({
    id: z.optional(z.string()),
    deliveryAddress: z.optional(address),
    shipmentMethodCode: z.string({ error: 'Shipment Method Code field is required' }),
    shipmentMethodOption: z.optional(z.nullable(z.string().nullish())).transform(value => value ?? undefined),
    fulfillmentCenterId: z.optional(z.string()),
  }),
});

const addOrUpdateCartShipment = z.object({
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('short')),
  userId: z.optional(z.string()),
  inventory: z.optional(z.string()),
  cartName: z.optional(z.string({ error: 'Cart Name field is required' })),
  shipment: z.object({
    id: z.optional(z.string()),
    deliveryAddress: z.optional(memberAddress),
    shipmentMethodCode: z.string({ error: 'Shipment Method Code field is required' }),
    shipmentMethodOption: z.optional(z.nullable(z.string().nullish())).transform(value => value ?? undefined),
    fulfillmentCenterId: z.optional(z.string()),
  }),
});

const clearDefaultCartShipments = z.void();

const clearCartShipments = z.object({
  cartId: z.optional(z.string({ error: 'Cart Id field is required' })),
  userId: z.optional(z.string({ error: 'User Id field is required' })),
  inInventory: z.optional(z.string({ error: 'Inventory Id field is required' })),
  type: z.optional(cartQueryTypes.default('short')),
  cartName: z.optional(z.string({ error: 'Cart Name field is required' })),
});

const addOrUpdateDefaultCartPayment = z.object({
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('full')),
  payment: z.object({
    amount: z.number(),
    id: z.optional(z.string()),
    billingAddress: z.optional(address),
    paymentGatewayCode: z.string({ error: 'Payment Method Code field is required' }),
  }),
});

const addOrUpdateCartPayment = z.object({
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('withPayments')),
  userId: z.optional(z.string({ error: 'User Id field is required' })),
  inInventory: z.optional(z.string({ error: 'Inventory Id field is required' })),
  payment: z.object({
    amount: z.optional(z.number()),
    id: z.optional(z.string()),
    billingAddress: z.optional(memberAddress.partial()),
    paymentGatewayCode: z.optional(z.string({ error: 'Payment Method Code field is required' })),
  }),
});

const mergeCart = z.object({
  secondCartId: z.string({ error: 'Second Cart Id field is required' }),
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('full')),
});

const mergeCartItemsByProductSKUs = z.object({
  cartId: z.string({ error: 'Cart Id field is required' }),
  items: z.array(
    z.object({
      lineItemId: z.string(),
      productName: z.string(),
      productSku: z.string(),
      quantity: z.number(),
    }),
  ),
  originalItems: z.array(
    z.object({
      lineItemId: z.string(),
      productName: z.string(),
      productSku: z.string(),
      quantity: z.number(),
    }),
  ),
});

const checkout = z.object({
  userId: z.string({ error: 'User Id field is required' }),
  inInventory: z.optional(z.string({ error: 'Inventory Id field is required' })),
});
const checkoutWithInventory = z.object({
  userId: z.string({ error: 'User Id field is required' }),
  inInventory: z.optional(z.object({ id:z.string({error: 'Inventory Id field is required' }),name:z.optional(z.string())})),
});
const createOrderFromCart = z.string({ error: 'Cart Id field is required' });

const updateCartDeliveryDate = z.object({
  value: CommonSchemas.dateTransformer.nullable(),
  cartId: z.string({ error: 'Cart Id field is required' }),
});

const updateCartIsPreBooking = z.object({
  value: z.boolean({ error: 'Property Value field is required' }),
  cartId: z.string({ error: 'Cart Id field is required' }),
});

const updateCartOrderSource = z.object({
  value: z.any(),
  cartId: z.string({ error: 'Cart Id field is required' }),
});

const updateCartDeliveryDateWithUserIdAndInventory = z.object({
  value: CommonSchemas.dateTransformer.nullable(),
  cartId: z.string({ error: 'Cart Id field is required' }),
  userId: z.optional(z.string({ error: 'User Id field is required' })),
  inInventory: z.optional(z.string({ error: 'Inventory Id field is required' })),
  type: z.optional(cartQueryTypes.default('short')),
});

const updateCartIsPreBookingWithUserIdAndInventory = z.object({
  value: z.boolean({ error: 'Property Value field is required' }),
  cartId: z.string({ error: 'Cart Id field is required' }),
  userId: z.optional(z.string({ error: 'User Id field is required' })),
  inInventory: z.optional(z.string({ error: 'Inventory Id field is required' })),
  type: z.optional(cartQueryTypes.default('short')),
});

const clearPaymentsWithUserIdAndInventory = z.object({
  cartId: z.string({ error: 'Cart Id field is required' }),
  type: z.optional(cartQueryTypes.default('short')),
  inventory: z.optional(z.string()),
  userId: z.optional(z.string()),
});

const addOrUpdateCartComment = z.object({
  cartId: z.string({ error: 'Cart Id field is required' }),
  comment: z.string({ error: 'Comment field is required' }),
  type: z.optional(cartQueryTypes.default('short')),
  inventory: z.optional(z.string()),
  userId: z.optional(z.string()),
});

export const Schema = {
  getOrCreateCart,
  addProductToCart,
  changeProductQuantityInCart,
  clearCart,
  removeCartItem,
  addOrUpdateDefaultCartShipment,
  addOrUpdateCartShipment,
  addOrUpdateDefaultCartPayment,
  mergeCart,
  checkout,
  createOrderFromCart,
  getOrCreateDefaultGroupedProductsCart,
  mergeCartItemsByProductSKUs,
  refreshDefaultCart,
  clearDefaultCartShipments,
  getOrCreateCartByUserIdAndInventory,
  clearCartShipments,
  addProductToCartWithUserIdAndInventory,
  changeProductQuantityInCartWithUserIdAndInventory,
  removeCartItemWithUserIdAndInventory,
  clearCartWithUserIdAndInventory,
  refreshDefaultCartWithUserIdAndInventory,
  updateCartDeliveryDate,
  updateCartIsPreBooking,
  updateCartDeliveryDateWithUserIdAndInventory,
  updateCartIsPreBookingWithUserIdAndInventory,
  clearPaymentsWithUserIdAndInventory,
  addOrUpdateCartPayment,
  updateCartOrderSource,
  addOrUpdateCartComment,
  checkoutWithInventory
};
