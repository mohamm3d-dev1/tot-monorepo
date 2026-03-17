'use server';

import { client } from '../client';
import { Schema } from './schema';
import { Models } from '../../../../rest';

export const searchListEntries = client
  .metadata({module:"List Entry", action:"searchListEntries"}).inputSchema(Schema.searchListEntries)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.ListEntryService?.searchListEntries(parsedInput as Models.SearchListEntryFilterInputs);
  });
