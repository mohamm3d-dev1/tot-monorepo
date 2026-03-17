'use server';

import { client } from '../client';
import { Schema } from './schema';

export const sync = client.metadata({module:"Integration", action:"sync"}).inputSchema(Schema.sync).action(async ({ parsedInput, ctx: { _context } }) => {
  const { endpoint } = parsedInput;
  return await _context.IntegrationService?.sync(endpoint);
});
