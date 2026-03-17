'use server';

import { client } from '../client';
import { Schema } from './schema';

export const loadConfiguration = client
  .metadata({module:"Payment", action:"loadConfiguration"}).inputSchema(Schema.loadConfiguration)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { methodName, params } = parsedInput;
    return _context.paymentServices?.loadConfiguration(methodName, params);
  });

export const confirmPayment = client
  .metadata({module:"Payment", action:"confirmPayment"}).inputSchema(Schema.confirmPayment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { methodName, params } = parsedInput;
    return _context.paymentServices?.confirmPayment(methodName, params);
  });

export const isPaymentMethodHasGateway = client
  .metadata({module:"Payment", action:"isPaymentMethodHasGateway"}).inputSchema(Schema.isPaymentMethodHasGateway)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { methodName } = parsedInput;
    return _context.paymentServices?.hasGateway(methodName);
  });
