'use server';
import { Models } from '../../../../rest';
import { client } from '../client';
import { Schema } from './schema';
import { revalidatePath } from 'next/cache';

export const searchCustomerSegment = client
  .metadata({module:"Customer Segment", action:"searchCustomerSegment"}).inputSchema(Schema.searchCustomerSegment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.marketingService?.searchCustomerSegment(
      parsedInput as Models.SearchCustomerSegmentsFilterInputs,
    );
  });

export const addCustomerSegment = client
  .metadata({module:"Customer Segment", action:"addCustomerSegment"}).inputSchema(Schema.addCustomerSegment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.marketingService?.addCustomerSegment(parsedInput);
    if (response?.data) {
      revalidatePath('/customer-segments/list');
    }
    return response;
  });

export const updateCustomerSegment = client
  .metadata({module:"Customer Segment", action:"updateCustomerSegment"}).inputSchema(Schema.updateCustomerSegment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.marketingService?.updateCustomerSegment(parsedInput);
    if (response?.data) {
      revalidatePath('/customer-segments/list');
    }
    return response;
  });

export const deleteCustomerSegment = client
  .metadata({module:"Customer Segment", action:"deleteCustomerSegment"}).inputSchema(Schema.deleteCustomerSegment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    const response = await _context.marketingService?.deleteCustomerSegment(id);
    if (response?.data) {
      revalidatePath('/customer-segments/list');
    }
    return response;
  });
