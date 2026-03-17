'use server';

import { cache } from 'react';
import { client } from '../client';
import { Schema } from './schema';

export const searchCategories = cache(
  client.metadata({module:"Category", action:"searchCategories"}).inputSchema(Schema.searchCategories).action(async ({ parsedInput, ctx: { _context } }) => {
    const { skip, take, displayInStock, filter, sort, keyword, fuzzy, fuzzyLevel, categoryIds, type, level ,descriptionType} =
      parsedInput;
    const data = _context.categoryService?.getCategories(
      (skip || 0).toString(),
      take,
      displayInStock,
      keyword,
      filter,
      fuzzy,
      fuzzyLevel,
      sort,
      categoryIds,
      type,
      level,
      descriptionType
    );

    return data;
  }),
);

export const getCategoryBySlug = client
  .metadata({module:"Category", action:"getCategoryBySlug"}).inputSchema(Schema.getCategoryBySlug)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { slug } = parsedInput;
    return _context.categoryService?.getCategoryBySlug(slug);
  });

  export const getCategoryById = client
  .metadata({module:"Category", action:"getCategoryById"}).inputSchema(Schema.getCategoryById)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return _context.categoryService?.getCategoryById(parsedInput);
  });

  export const getChildCategories = client
  .metadata({module:"Category", action:"getChildCategories"}).inputSchema(Schema.getChildCategories)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const {maxLevel, categoryId, onlyActive, productFilter} = parsedInput;
    return _context.categoryService?.getChildCategories(maxLevel, categoryId, onlyActive, productFilter);
  });
