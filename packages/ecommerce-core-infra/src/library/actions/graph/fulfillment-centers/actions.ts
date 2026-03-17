'use server';

import { cache } from 'react';

import { env } from '../../../env.js';
import { GContracts } from '../../../../graph';

import { client } from '../client';
import { Schema } from './schema';

export const getFulfillmentCenters = cache(
  client.metadata({module:"FulfillmentCenters", action:"getFulfillmentCenters"}).inputSchema(Schema.getFulfillmentCenters).action(async ({ parsedInput, ctx: { _context } }) => {
    const { skip, take, fulfillmentCenterIds, query, sort } = parsedInput ?? {};
    return _context.fulfillmentCenterServices?.getFulfillmentCenters(
      skip?.toString(),
      take,
      query,
      sort,
      fulfillmentCenterIds,
    );
  }),
);

export const getDefaultInventory = cache(
  client.metadata({module:"FulfillmentCenters", action:"getDefaultInventory"}).inputSchema(Schema.getDefaultInventory).action(async ({ parsedInput, ctx: { _context } }) => {
    return {
      data: { ...parsedInput },
    } as GContracts.Result<{ id: string; name: string; phone: string; line1: string; geoLocation: string }>;
  }),
);
