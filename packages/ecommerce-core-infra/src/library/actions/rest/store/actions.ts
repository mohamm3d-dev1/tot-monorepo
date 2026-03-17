'use server';

import { client } from '../client';
import { Schema } from './schema';
import { Contracts, Models } from '../../../../rest';

export const searchStore = client.metadata({module:"Store", action:"searchStore"}).inputSchema(Schema.searchStore).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.storeServices?.searchStores(parsedInput as Models.SearchStoreFilterInputs);
});

export const storeContentLinks = client.metadata({module:"Store", action:"storeContentLinks"}).action(async ({ parsedInput, ctx: { _context } }) => {
  return {
    data: [
      { label: 'contact-us', value: 'contact-us', path: '/contact-us' },
      { label: 'our-story', value: 'our-story', path: '/our-story' },
      { label: 'terms-and-conditions', value: 'content/terms-and-conditions', path: '/content/terms-and-conditions' },
      { label: 'delivery-policy', value: 'content/delivery-policy', path: '/content/delivery-policy' },
      { label: 'return-policy', value: 'content/return-policy', path: '/content/return-policy' },
      { label: 'f-and-q', value: 'content/f-and-q', path: '/content/f-and-q' },
      { label: 'privacy-policy', value: 'content/privacy-policy', path: '/content/privacy-policy' },
      { label: 'all-products', value: '/list', path: '/list' },
      { label: 'home', value: '/', path: '/' },
    ],
  } as Contracts.Result<Array<{ label: string; value: string; path: string }>>;
});

export const getStore = client.metadata({module:"Store", action:"getStore"}).inputSchema(Schema.getStore).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  return await _context.storeServices?.getStore(id);
});
