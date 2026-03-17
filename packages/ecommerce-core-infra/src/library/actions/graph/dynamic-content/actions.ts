'use server';

import { cache } from 'react';

import { client } from '../client';
import { Schema } from './schema';

export const getDynamicContent = cache(
  client.metadata({module:"DynamicContent", action:"getDynamicContent"}).inputSchema(Schema.getDynamicContent).action(async ({ parsedInput, ctx: { _context } }) => {
 const { placeholderName, categoryId, productId } = parsedInput;
  return _context.dynamicContentServices?.getDynamicContent(placeholderName, categoryId, productId);
  }),
);
