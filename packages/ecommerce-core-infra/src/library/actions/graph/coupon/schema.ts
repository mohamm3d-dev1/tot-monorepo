'server only';

import { z } from 'zod';

const addCoupon = z.object({
  type: z.enum(['short', 'full']).default('short'),
  cartId: z.optional(z.string()),
  couponCode: z.string(),
});
const removeCoupon = z.object({
  cartId: z.optional(z.string()),
  couponCode: z.string(),
  type: z.enum(['short', 'full']).default('short'),
});
const validateCoupon = z.object({
  coupon: z.string(),
  cartId: z.optional(z.string()),
});

export const Schema = { addCoupon, removeCoupon, validateCoupon };
