'use server';

import { client } from '../client';
import { Schema } from './schema';
import { Models } from '../../../../rest';

export const searchCart = client.metadata({module:"Cart", action:"searchCart"}).inputSchema(Schema.searchCart).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.cartServices?.searchCarts(parsedInput as Models.SearchCartFilterInputs);
});

export const searchWishlists = client
  .metadata({module:"Cart", action:"searchWishlists"}).inputSchema(Schema.searchWishlists)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.cartServices?.searchWishlists(parsedInput as Omit<Models.SearchCartFilterInputs, 'type'>);
  });

  export const getCart = client.metadata({module:"Cart", action:"getCart"}).inputSchema(Schema.getCart).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  return await _context.cartServices?.getCart(id);
});

export const getWishlist = client.metadata({module:"Cart", action:"getWishlist"}).inputSchema(Schema.getWishlist).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  return await _context.cartServices?.getWishlist(id);
});
