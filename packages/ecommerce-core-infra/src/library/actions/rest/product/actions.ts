'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';
import { DTO, Models } from '../../../../rest';

export const searchProduct = client.metadata({module:"Product", action:"searchProduct"}).inputSchema(Schema.searchProduct).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.productServices?.searchProducts(parsedInput as Models.SearchProductFilterInputs);
});

export const getProduct = client.metadata({module:"Product", action:"getProduct"}).inputSchema(Schema.getProduct).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id, responseGroup } = parsedInput;
  return await _context.productServices?.getProduct(id, responseGroup);
});

export const addProduct = client.metadata({module:"Product", action:"addProduct"}).inputSchema(Schema.addProduct).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.productServices?.addProduct(parsedInput as Partial<DTO.IProductDTO>);
  if (response?.data) {
    revalidatePath('/products/list');
  }
  return response;
});

export const updateProduct = client.metadata({module:"Product", action:"updateProduct"}).inputSchema(Schema.updateProduct).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.productServices?.updateProduct(parsedInput as Partial<DTO.IProductDTO>);
  if (response?.data) {
    revalidatePath('/products/list');
  }
  return response;
});

export const deleteProduct = client.metadata({module:"Product", action:"deleteProduct"}).inputSchema(Schema.deleteProduct).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  const response = await _context.productServices?.deleteProduct(id);
  if (response?.data) {
    revalidatePath('/products/list');
  }
  return response;
});

export const getCatalogProductProperties = client
  .metadata({module:"Product", action:"getCatalogProductProperties"}).inputSchema(Schema.getCatalogProductProperties)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    return await _context.productServices?.getCatalogProductProperties(id);
  });
