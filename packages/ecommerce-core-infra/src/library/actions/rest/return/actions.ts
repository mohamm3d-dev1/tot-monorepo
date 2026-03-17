'use server';

import { Models } from '../../../../rest';

import { client } from '../client';
import { Schema } from './schema';

export const searchReturn = client.metadata({module:"Return", action:"searchReturn"}).inputSchema(Schema.searchReturns).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.returnService?.searchReturns(parsedInput as Models.SearchReturnsFilterInputs);
});
