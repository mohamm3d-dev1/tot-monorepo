'use server';

import { z } from 'zod';
import { client } from '../client';

export const getStoreInfo = client
  .metadata({module:"Store", action:"getStoreInfo"}).inputSchema(z.void())
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return _context.storeService?.getStoreInfo();
  });