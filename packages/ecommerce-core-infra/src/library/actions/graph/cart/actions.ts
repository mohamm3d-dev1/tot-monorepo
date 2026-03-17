"use server";

import { cache } from "react";

import { client } from "../client";
import { Schema } from "./schema";
import { env } from "../../../env.js";
import { InventoryRegionCheckoutProcess } from "./InventoryRegionCheckoutProcess";

export const getOrCreateDefaultCart = cache(
  client
    .metadata({ module: "Cart", action: "getOrCreateDefaultCart" })
    .inputSchema(Schema.getOrCreateCart)
    .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
      const type = parsedInput;
      return _context.cartServices?.getOrCreateCart(
        type != undefined ? type : "short",
        selectedInventory?.id
      );
    })
);

export const getOrCreateCartByUserIdAndInventory = cache(
  client
    .metadata({ module: "Cart", action: "getOrCreateCartByUserIdAndInventory" })
    .inputSchema(Schema.getOrCreateCartByUserIdAndInventory)
    .action(async ({ parsedInput, ctx: { _context } }) => {
      const { type, userId, inInventory } = parsedInput;
      return _context.cartServices?.getOrCreateCart(
        type,
        inInventory,
        undefined,
        userId
      );
    })
);

export const refreshDefaultCart = client
  .metadata({ module: "Cart", action: "refreshDefaultCart" })
  .inputSchema(Schema.refreshDefaultCart)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const type = parsedInput;
    const refreshDefaultCartStatus =
      await _context.cartServices?.refreshDefaultCart(
        type != undefined ? type : "short",
        selectedInventory?.id
      );

    return refreshDefaultCartStatus;
  });

export const refreshDefaultCartWithUserIdAndInventory = client
  .metadata({
    module: "Cart",
    action: "refreshDefaultCartWithUserIdAndInventory",
  })
  .inputSchema(Schema.refreshDefaultCartWithUserIdAndInventory)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { type, userId, inInventory, cartId } = parsedInput;
    return await _context.cartServices?.refreshDefaultCart(
      type,
      inInventory,
      undefined,
      cartId,
      userId
    );
  });

export const getOrCreateDefaultGroupedProductsCart = cache(
  client
    .metadata({
      module: "Cart",
      action: "getOrCreateDefaultGroupedProductsCart",
    })
    .inputSchema(Schema.getOrCreateDefaultGroupedProductsCart)
    .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
      return _context.cartServices?.getOrCreateGroupedProductsCart(
        selectedInventory?.id
      );
    })
);

export const mergeCartItemsByProductSKUs = cache(
  client
    .metadata({ module: "Cart", action: "mergeCartItemsByProductSKUs" })
    .inputSchema(Schema.mergeCartItemsByProductSKUs)
    .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
      const { cartId, items, originalItems } = parsedInput;
      return _context.cartServices?.mergeCartItemsByProductSKUs(
        cartId,
        items,
        originalItems,
        "short",
        selectedInventory?.id
      );
    })
);

export const addProductToCart = client
  .metadata({ module: "Cart", action: "addProductToCart" })
  .inputSchema(Schema.addProductToCart)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const { productId, cartId, type, quantity } = parsedInput;
    const response = await _context.cartServices?.addItemToCart(
      productId,
      quantity,
      cartId,
      selectedInventory?.id,
      type
    );
    return response;
  });

export const addProductToCartWithUserIdAndInventory = client
  .metadata({
    module: "Cart",
    action: "addProductToCartWithUserIdAndInventory",
  })
  .inputSchema(Schema.addProductToCartWithUserIdAndInventory)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { productId, cartId, type, quantity, userId, inventory } =
      parsedInput;
    const response = await _context.cartServices?.addItemToCart(
      productId,
      quantity,
      cartId,
      inventory,
      type,
      undefined,
      undefined,
      userId
    );
    return response;
  });

export const changeProductQuantityInCart = client
  .metadata({ module: "Cart", action: "changeProductQuantityInCart" })
  .inputSchema(Schema.changeProductQuantityInCart)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const { lineItemId, cartId, type, quantity } = parsedInput;
    const response = await _context.cartServices?.changeCartItemQuantity(
      lineItemId,
      quantity,
      cartId,
      selectedInventory?.id,
      type
    );

    return response;
  });

export const changeProductQuantityInCartWithUserIdAndInventory = client
  .metadata({
    module: "Cart",
    action: "changeProductQuantityInCartWithUserIdAndInventory",
  })
  .inputSchema(Schema.changeProductQuantityInCartWithUserIdAndInventory)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { lineItemId, cartId, type, quantity, inventory, userId } =
      parsedInput;
    const response = await _context.cartServices?.changeCartItemQuantity(
      lineItemId,
      quantity,
      cartId,
      inventory,
      type,
      undefined,
      userId
    );

    return response;
  });

export const clearCart = client
  .metadata({ module: "Cart", action: "clearCart" })
  .inputSchema(Schema.clearCart)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const { cartId, type } = parsedInput;
    const response = await _context.cartServices?.clearCart(
      cartId,
      selectedInventory?.id,
      type
    );

    return response;
  });

export const clearCartWithUserIdAndInventory = client
  .metadata({ module: "Cart", action: "clearCartWithUserIdAndInventory" })
  .inputSchema(Schema.clearCartWithUserIdAndInventory)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { cartId, type, userId, inventory } = parsedInput;
    const response = await _context.cartServices?.clearCart(
      cartId,
      inventory,
      type,
      undefined,
      userId
    );

    return response;
  });

export const removeCartItem = client
  .metadata({ module: "Cart", action: "removeCartItem" })
  .inputSchema(Schema.removeCartItem)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const { cartId, type, lineItemId } = parsedInput;
    const response = await _context.cartServices?.removeCartItem(
      lineItemId,
      cartId,
      selectedInventory?.id,
      type
    );

    return response;
  });

export const removeCartItemWithUserIdAndInventory = client
  .metadata({ module: "Cart", action: "removeCartItemWithUserIdAndInventory" })
  .inputSchema(Schema.removeCartItemWithUserIdAndInventory)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { cartId, type, lineItemId, inventory, userId } = parsedInput;
    const response = await _context.cartServices?.removeCartItem(
      lineItemId,
      cartId,
      inventory,
      type,
      undefined,
      userId
    );

    return response;
  });

export const addOrUpdateDefaultCartShipment = client
  .metadata({ module: "Cart", action: "addOrUpdateDefaultCartShipment" })
  .inputSchema(Schema.addOrUpdateDefaultCartShipment)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const { cartId, type, shipment } = parsedInput;
    const response =
      await _context.cartServices?.addOrUpdateDefaultCartShipment(
        cartId,
        shipment,
        selectedInventory?.id,
        type
      );

    return response;
  });

export const addOrUpdateCartShipment = client
  .metadata({ module: "Cart", action: "addOrUpdateCartShipment" })
  .inputSchema(Schema.addOrUpdateCartShipment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { cartId, type, shipment, inventory, userId, cartName } = parsedInput;
    const response = await _context.cartServices?.addOrUpdateCartShipment(
      cartId,
      shipment,
      inventory,
      type,
      cartName,
      userId
    );

    return response;
  });

export const clearDefaultCartShipments = client
  .metadata({ module: "Cart", action: "clearDefaultCartShipments" })
  .inputSchema(Schema.clearDefaultCartShipments)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const response = await _context.cartServices?.clearDefaultCartShipments(
      selectedInventory?.id
    );

    return response;
  });

export const clearCartShipments = client
  .metadata({ module: "Cart", action: "clearCartShipments" })
  .inputSchema(Schema.clearCartShipments)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { type, cartId, userId, inInventory, cartName } = parsedInput;
    const response = await _context.cartServices?.clearDefaultCartShipments(
      inInventory,
      type,
      cartName,
      userId,
      cartId
    );

    return response;
  });

export const addOrUpdateDefaultCartPayment = client
  .metadata({ module: "Cart", action: "addOrUpdateDefaultCartPayment" })
  .inputSchema(Schema.addOrUpdateDefaultCartPayment)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const { cartId, type, payment } = parsedInput;
    const response = await _context.cartServices?.addOrUpdateDefaultCartPayment(
      cartId,
      payment,
      selectedInventory?.id,
      type
    );

    return response;
  });

export const addOrUpdateCartPayment = client
  .metadata({ module: "Cart", action: "addOrUpdateCartPayment" })
  .inputSchema(Schema.addOrUpdateCartPayment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { cartId, type, payment, inInventory, userId } = parsedInput;
    const response = await _context.cartServices?.addOrUpdateCartPayment(
      cartId,
      payment,
      inInventory,
      type,
      undefined,
      userId
    );

    return response;
  });

export const mergeCart = client
  .metadata({ module: "Cart", action: "mergeCart" })
  .inputSchema(Schema.mergeCart)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const { cartId, type, secondCartId } = parsedInput;
    const response = await _context.cartServices?.mergeCart(
      cartId,
      secondCartId,
      selectedInventory?.id,
      type
    );

    return response;
  });

export const checkoutWithInventoryRegionCheckoutProcess = client
  .metadata({
    module: "Cart",
    action: "checkoutWithInventoryRegionCheckoutProcess",
  })
  .inputSchema(Schema.checkout)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { inInventory, userId } = parsedInput;
    const response = await _context.checkoutServices?.checkout(
      InventoryRegionCheckoutProcess,
      undefined,
      userId
    );

    return response;
  });

export const checkout = client
  .metadata({ module: "Cart", action: "checkout" })
  .inputSchema(Schema.checkout)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { inInventory, userId } = parsedInput;
    const response = await _context.checkoutServices?.checkout(
      undefined,
      undefined,
      userId
    );

    return response;
  });

export const checkoutWithInventory = client
  .metadata({ module: "Cart", action: "checkoutWithInventory" })
  .inputSchema(Schema.checkoutWithInventory)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { inInventory, userId } = parsedInput;
    const response = await _context.checkoutServices?.checkout(
      InventoryRegionCheckoutProcess,
      inInventory,
      userId
    );
    return response;
  });

export const createOrderFromCart = client
  .metadata({ module: "Cart", action: "createOrderFromCart" })
  .inputSchema(Schema.createOrderFromCart)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response =
      await _context.cartServices?.createOrderFromCart(parsedInput);

    return response;
  });

export const updateCartDeliveryDate = client
  .metadata({ module: "Cart", action: "updateCartDeliveryDate" })
  .inputSchema(Schema.updateCartDeliveryDate)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { value, cartId } = parsedInput;
    const name = env.DP_DELIVERY_DATE_NAME;
    return _context.cartServices?.updateCartDeliveryDate(value, name, cartId);
  });

export const updateCartIsPreBooking = client
  .metadata({ module: "Cart", action: "updateCartIsPreBooking" })
  .inputSchema(Schema.updateCartIsPreBooking)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { value, cartId } = parsedInput;
    const name = env.DP_PRE_ORDER_NAME;
    return _context.cartServices?.updateCartIsPreBooking(value, name, cartId);
  });

export const updateCartOrderSource = client
  .metadata({ module: "Cart", action: "updateCartOrderSource" })
  .inputSchema(Schema.updateCartOrderSource)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { value, cartId } = parsedInput;
    const name = env.DP_CART_ORDER_SOURCE_NAME;
    return _context.cartServices?.updateCartOrderSource(value, name, cartId);
  });

export const updateCartDeliveryDateWithUserIdAndInventory = client
  .metadata({
    module: "Cart",
    action: "updateCartDeliveryDateWithUserIdAndInventory",
  })
  .inputSchema(Schema.updateCartDeliveryDateWithUserIdAndInventory)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { value, cartId, inInventory, userId, type } = parsedInput;
    const name = env.DP_DELIVERY_DATE_NAME;
    return _context.cartServices?.updateCartDeliveryDate(
      value,
      name,
      cartId,
      undefined,
      undefined,
      inInventory,
      userId,
      type
    );
  });

export const updateCartIsPreBookingWithUserIdAndInventory = client
  .metadata({
    module: "Cart",
    action: "updateCartIsPreBookingWithUserIdAndInventory",
  })
  .inputSchema(Schema.updateCartIsPreBookingWithUserIdAndInventory)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { value, cartId, inInventory, userId, type } = parsedInput;
    const name = env.DP_PRE_ORDER_NAME;
    return _context.cartServices?.updateCartIsPreBooking(
      value,
      name,
      cartId,
      undefined,
      undefined,
      inInventory,
      userId,
      type
    );
  });

export const clearPaymentsWithUserIdAndInventory = client
  .metadata({ module: "Cart", action: "clearPaymentsWithUserIdAndInventory" })
  .inputSchema(Schema.clearPaymentsWithUserIdAndInventory)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { cartId, type, userId, inventory } = parsedInput;
    const response = await _context.cartServices?.clearPayments(
      cartId,
      undefined,
      inventory,
      type,
      undefined,
      userId
    );

    return response;
  });

export const addOrUpdateCartComment = client
  .metadata({ module: "Cart", action: "addOrUpdateCartComment" })
  .inputSchema(Schema.addOrUpdateCartComment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { cartId, type, userId, inventory, comment } = parsedInput;
    const response = await _context.cartServices?.addOrUpdateCartComment(
      comment,
      cartId,
      undefined,
      inventory,
      type,
      undefined,
      userId
    );

    return response;
  });
