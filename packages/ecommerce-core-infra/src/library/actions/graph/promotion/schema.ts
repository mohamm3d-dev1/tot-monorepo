"server only";

import { GModels } from "../../../../graph";
import { z } from "zod";
const cartQueryTypes = z.string() as z.ZodType<GModels.CartQueryTypes>;

const addGiftItems = z.object({
  cartId: z.string({ error: "Cart id is required" }),
  ids: z.array(z.string({ error: "Ids are required" })),
  cartName: z.optional(z.string()),
  storeId: z.optional(z.string()),
  userId: z.optional(z.string()),
  fulfillmentCenterId: z.optional(z.string()),
  currencyCode: z.optional(z.string()),
  cultureName: z.optional(z.string()),
  cartType: z.optional(z.string()),
  type: z.optional(cartQueryTypes.default("short")),
});
const rejectGiftItems = z.object({
  cartId: z.string({ error: "Cart id is required" }),
  ids: z.array(z.string({ error: "Ids are required" })),
  cartName: z.optional(z.string()),
  storeId: z.optional(z.string()),
  userId: z.optional(z.string()),
  fulfillmentCenterId: z.optional(z.string()),
  currencyCode: z.optional(z.string()),
  cultureName: z.optional(z.string()),
  cartType: z.optional(z.string()),
  type: z.optional(cartQueryTypes.default("short")),
});

export const Schema = {
  rejectGiftItems,
  addGiftItems,
};
