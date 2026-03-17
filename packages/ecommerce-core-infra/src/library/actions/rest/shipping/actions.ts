'use server';

import { client } from '../client';

export const getShippingMethods = client.metadata({module:"Shipping", action:"getShippingMethods"}).action(async ({ ctx: { _context } }) => {
  return await _context.shippingServices?.getShippingMethods();
});
