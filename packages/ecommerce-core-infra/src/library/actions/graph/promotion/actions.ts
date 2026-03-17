"use server";

import { cache } from "react";
import { client } from "../client";
import { Schema } from "./schema";

export const addGiftItems = client
  .metadata({ module: "Promotion", action: "addGiftItems" })
  .inputSchema(Schema.addGiftItems)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const {
      cartId,
      ids,
      cartName,
      cartType,
      cultureName,
      currencyCode,
      fulfillmentCenterId,
      storeId,
      type,
      userId,
    } = parsedInput;
    return _context.promotionService?.addGiftItems(
      cartId,
      ids,
      userId,
      cartName,
      storeId,
      fulfillmentCenterId,
      currencyCode,
      cultureName,
      cartType,
      type
    );
  });

export const rejectGiftItems = client
  .metadata({ module: "Promotion", action: "rejectGiftItems" })
  .inputSchema(Schema.rejectGiftItems)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const {
      cartId,
      ids,
      cartName,
      cartType,
      cultureName,
      currencyCode,
      fulfillmentCenterId,
      storeId,
      type,
      userId,
    } = parsedInput;
    return _context.promotionService?.rejectGiftItems(
      cartId,
      ids,
      userId,
      cartName,
      storeId,
      fulfillmentCenterId,
      currencyCode,
      cultureName,
      cartType,
      type
    );
  });
