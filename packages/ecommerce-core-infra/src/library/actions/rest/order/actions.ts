'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';
import { Models } from '../../../../rest';
import moment from 'moment';

export const searchOrder = client.metadata({module:"Order", action:"searchOrder"}).inputSchema(Schema.searchOrder).action(async ({ parsedInput, ctx: { _context } }) => {
  let refinedInputs = { ...parsedInput };

  if (
    refinedInputs?.startDate &&
    refinedInputs?.endDate &&
    refinedInputs?.startDate.toString() === refinedInputs.endDate.toString()
  ) {
    refinedInputs.endDate = new Date(moment(refinedInputs.endDate).add(1, 'days').format('YYYY-MM-DD'));
  }

  return await _context.orderServices?.searchOrders(refinedInputs as Models.SearchOrderFilterInputs);
});

export const updateOrder = client.metadata({module:"Order", action:"updateOrder"}).inputSchema(Schema.updateOrder).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.orderServices?.updateOrder(parsedInput as any);
  if (response?.data) {
    revalidatePath('/orders/list/all');
    revalidatePath('/orders/list/delivered');
    revalidatePath('/orders/list/pickups');
    revalidatePath('/orders/list/returns');
    revalidatePath('/orders/list/cancelled');
  }
  return response;
});

export const recalculateOrder = client.metadata({module:"Order", action:"recalculateOrder"}).inputSchema(Schema.updateOrder).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.orderServices?.recalculateOrder(parsedInput as any);
  if (response?.data) {
    revalidatePath('/orders/list/all');
    revalidatePath('/orders/list/delivered');
    revalidatePath('/orders/list/pickups');
    revalidatePath('/orders/list/returns');
    revalidatePath('/orders/list/cancelled');
  }
  return response;
});

export const deleteOrder = client.metadata({module:"Order", action:"deleteOrder"}).inputSchema(Schema.deleteOrder).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  const response = await _context.orderServices?.deleteOrder(id);
  if (response?.data) {
    revalidatePath('/orders/list/all');
    revalidatePath('/orders/list/delivered');
    revalidatePath('/orders/list/pickups');
    revalidatePath('/orders/list/returns');
    revalidatePath('/orders/list/cancelled');
  }
  return response;
});

export const getOrder = client.metadata({module:"Order", action:"getOrder"}).inputSchema(Schema.getOrder).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.orderServices?.getOrder(parsedInput);
});
