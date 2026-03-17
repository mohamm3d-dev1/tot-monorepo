'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';
import { Models } from '../../../../rest';

export const searchCustomer = client
  .metadata({module:"Customer", action:"searchCustomer"}).inputSchema(Schema.searchCustomer)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.customerServices?.searchCustomers(parsedInput as Models.SearchCustomerFilterInputs);
  });

export const addCustomer = client.metadata({module:"Customer", action:"addCustomer"}).inputSchema(Schema.addCustomer).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.customerServices?.addCustomer(parsedInput as any);
  if (response?.data) {
    revalidatePath('/customers/list');
  }
  return response;
});
export const updateCustomer = client
  .metadata({module:"Customer", action:"updateCustomer"}).inputSchema(Schema.updateCustomer)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.customerServices?.updateCustomer(parsedInput as any);
    if (response?.data) {
      revalidatePath('/customers/list');
    }
    return response;
  });

export const deleteCustomer = client
  .metadata({module:"Customer", action:"deleteCustomer"}).inputSchema(Schema.deleteCustomer)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    const response = await _context.customerServices?.deleteCustomer(id);
    if (response?.data) {
      revalidatePath('/customers/list');
    }
    return response;
  });

export const getCustomerDetails = client
  .metadata({module:"Customer", action:"getCustomerDetails"}).inputSchema(Schema.getCustomerDetails)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    return await _context.customerServices?.getCustomerDetails(id);
  });
