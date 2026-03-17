'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';

export const getPaymentMethods = client.metadata({module:"Payment", action:"getPaymentMethods"}).action(async ({ ctx: { _context } }) => {
  return await _context.paymentServices?.getPaymentMethods();
});

export const searchNativePaymentMethods = client
  .metadata({module:"Payment", action:"searchNativePaymentMethods"}).inputSchema(Schema.searchNativePayment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.paymentServices?.searchNativePaymentMethods(parsedInput);
  });
export const createNativePaymentMethods = client
  .metadata({module:"Payment", action:"createNativePaymentMethods"}).inputSchema(Schema.createNativePayment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const data = await _context.paymentServices?.createNativePaymentMethods(parsedInput);
    if (data) revalidatePath('native-payments/list');
    return data;
  });

export const updateNativePaymentMethods = client
  .metadata({module:"Payment", action:"updateNativePaymentMethods"}).inputSchema(Schema.updateNativePayment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const data = await _context.paymentServices?.updateNativePaymentMethods(parsedInput);
    if (data) revalidatePath('native-payments/list');
    return data;
  });

export const deleteNativePaymentMethods = client
  .metadata({module:"Payment", action:"deleteNativePaymentMethods"}).inputSchema(Schema.deleteNativePayment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    const data = await _context.paymentServices?.deleteNativePaymentMethods(id);
    if (data) revalidatePath('native-payments/list');
    return data;
  });
