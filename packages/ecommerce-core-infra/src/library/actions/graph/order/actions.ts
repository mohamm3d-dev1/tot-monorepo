'use server';

import { cache } from 'react';

import { env } from '../../../env.js';

import { client } from '../client';
import { Schema } from './schema';

export const getInvoice = cache(
  client.metadata({module:"Order", action:"getInvoice"}).inputSchema(Schema.getInvoice).action(async ({ parsedInput, ctx: { _context } }) => {
    const { number, id } = parsedInput;
    return _context.orderServices?.getInvoice?.(number, id);
  }),
);

export const updateOrderSource = cache(
  client.metadata({module:"Order", action:"updateOrderSource"}).inputSchema(Schema.updateOrderSource).action(async ({ parsedInput, ctx: { _context } }) => {
    const { orderId } = parsedInput;
    const name = env.DP_ORDER_SOURCE_NAME;
    const value = env.DP_CALL_CENTER_ORDER_SOURCE_VALUE;
    return _context.orderServices?.updateOrderDynamicProperties(name, value, orderId);
  }),
);

export const updateOrderDynamicProperties = cache(
  client.metadata({module:"Order", action:"updateOrderDynamicProperties"}).inputSchema(Schema.updateOrderDynamicProperties).action(async ({ parsedInput, ctx: { _context } }) => {
    const { orderId ,name,value} = parsedInput;
    return _context.orderServices?.updateOrderDynamicProperties(name, value, orderId);
  }),
);

export const updateOrderStatus = cache(
  client.metadata({module:"Order", action:"updateOrderStatus"}).inputSchema(Schema.updateOrderStatus).action(async ({ parsedInput, ctx: { _context } }) => {
    const { orderId, status } = parsedInput;
    return _context.orderServices?.changeOrderStatus(status, orderId);
  }),
);
