'use server';

import { client } from '../client';
import { Schema } from './schema';

export const addCoupon = client.metadata({module:"Coupon", action:"addCoupon"}).inputSchema(Schema.addCoupon).action(async ({ parsedInput, ctx: { _context } }) => {
  const { cartId, couponCode, type } = parsedInput;
  return _context.couponService?.addCoupon(type, couponCode, cartId);
});
export const removeCoupon = client.metadata({module:"Coupon", action:"removeCoupon"}).inputSchema(Schema.removeCoupon).action(async ({ parsedInput, ctx: { _context } }) => {
  const { cartId, couponCode, type } = parsedInput;
  return _context.couponService?.removeCoupon(type, couponCode, cartId);
});
export const validateCoupon = client
  .metadata({module:"Coupon", action:"validateCoupon"}).inputSchema(Schema.validateCoupon)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { cartId, coupon } = parsedInput;
    return _context.couponService?.validateCoupon(coupon, cartId);
  });
