'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';
import { Models } from '../../../../rest';

export const searchCategory = client
  .metadata({module:"Category", action:"searchCategory"}).inputSchema(Schema.searchCategory)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.categoryServices?.searchCategories(parsedInput as Models.SearchCategoryFilterInputs);
  });
export const addCategory = client.metadata({module:"Category", action:"addCategory"}).inputSchema(Schema.addCategory).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.categoryServices?.addCategory(parsedInput as any);
  if (response?.data) {
    revalidatePath('/categories/list');
  }
  return response;
});

export const updateCategory = client
  .metadata({module:"Category", action:"updateCategory"}).inputSchema(Schema.updateCategory)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.categoryServices?.updateCategory(parsedInput as any);
    if (response?.data) {
      revalidatePath('/categories/list');
    }
    return response;
  });

export const getCategory = client.metadata({module:"Category", action:"getCategory"}).inputSchema(Schema.getCategory).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  return await _context.categoryServices?.getCategory(id);
});

export const deleteCategory = client
  .metadata({module:"Category", action:"deleteCategory"}).inputSchema(Schema.deleteCategory)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    const response = await _context.categoryServices?.deleteCategory(id);
    if (response?.data) {
      revalidatePath('/categories/list');
    }
    return response;
  });
