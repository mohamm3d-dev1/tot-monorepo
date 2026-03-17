'use server';

import { cache } from 'react';

import { env } from '../../../env.js';
import { GDTO } from '../../../../graph';

import { client } from '../client';
import { Schema } from './schema';

/**
 * Gets a paginated list of products based on the specified filter and sorting criteria.
 *
 * @param after - Optional string specifying the cursor for pagination. Default is '0'.
 * @param first - Optional number specifying the maximum number of products to retrieve. Default is 12.
 * @param filter - Optional object for filtering search products. Default is:
 * {
 *   withFacets: true,
 *   withImages: true,
 *   categoryId: '',
 *   outlineNames: undefined,
 * }
 * @param keyword - Optional string for searching by keyword. Default is undefined.
 * @param fuzzy - Optional boolean for fuzzy matching. Default is undefined.
 * @param fuzzyLevel - Optional number for the level of fuzziness. Default is undefined.
 * @param sort - Optional string for sorting search products. Default is undefined.
 * @param productIds - Optional array of product IDs for filtering by product ID. Default is undefined.
 * @returns {Promise<Contracts.Result<Array<DTO.IProductDTO> | undefined>>} A promise that resolves to the list of products or an error result.
 */
export const searchProducts = client
  .metadata({module:"Products", action:"searchProducts"}).inputSchema(Schema.searchProducts)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const {
      skip,
      take,
      withFacets,
      withImages,
      withVariations,
      withPrices,
      withAvailability,
      withProperties,
      subTree,
      facets,
      availableIn,
      sort,
      priceRange,
      keyword,
      selectedCategory,
      product,
      storeId,
      productIds,
      inInventory,
      brand,
      color,
      fieldsFilter,
      withDescriptions
    } = parsedInput;

    return _context.productServices?.getProducts(
      skip.toString(),
      take,
      {
        withFacets,
        withImages,
        withVariations,
        withPrices,
        withAvailability,
        withProperties,
        subTree,
        termsFacets: facets?.map((x: any) => x.facet) ?? undefined,
        availableIn,
        priceRange,
        product: product as { [k in keyof GDTO.IProductFiltersDTO]: Array<string> },
        storeId,
        brand,
        color,
        withDescriptions
      },
      undefined,
      keyword,
      !!keyword,
      undefined,
      sort,
      productIds,
      selectedCategory,
      inInventory ?? selectedInventory?.id,
      fieldsFilter
    );
  });

export const getFeaturedProducts = client
  .metadata({module:"Products", action:"getFeaturedProducts"}).inputSchema(Schema.featuredProducts)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const { skip, take, subTree, availableIn, priceRange } = parsedInput;

    return _context.productServices?.getFeaturedProducts(
      skip.toString(),
      take,
      subTree,
      availableIn,
      priceRange,
      selectedInventory?.id,
    );
  });

  export const getTermFacets = client
  .metadata({module:"Products", action:"getTermFacets"}).inputSchema(Schema.getTermFacets)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const {storeId  }= parsedInput || {};
    return _context.productServices?.getTermFacets(
      storeId
    );
  });

export const getProductById = client
  .metadata({module:"Products", action:"getProductById"}).inputSchema(Schema.getProductById)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const { id, inInventory } = parsedInput;
    return _context.productServices?.getProductById(id, inInventory ?? selectedInventory?.id);
  });

export const getProductBySlug = client
  .metadata({module:"Products", action:"getProductBySlug"}).inputSchema(Schema.getProductBySlug)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const { slug } = parsedInput;
    return _context.productServices?.getProductBySlug(slug, selectedInventory?.id);
  });

export const getProductCategoryBySlug = client
  .metadata({module:"Products", action:"getProductCategoryBySlug"}).inputSchema(Schema.getProductCategoryBySlug)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { slug } = parsedInput;
    return _context.productServices?.getProductCategoryBySlug(slug);
  });

export const searchRelatedProducts = client
  .metadata({module:"Products", action:"searchRelatedProducts"}).inputSchema(Schema.searchRelatedProducts)
  .action(async ({ parsedInput, ctx: { _context, selectedInventory } }) => {
    const { productId } = parsedInput;
    return _context.productServices?.searchRelatedProducts(
      productId,
      undefined,
      undefined,
      undefined,
      undefined,
      selectedInventory?.id,
    );
  });

export const getProductReviews = client
  .metadata({module:"Products", action:"getProductReviews"}).inputSchema(Schema.getProductReviews)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { productId, skip, take, keyword, sort } = parsedInput;
    return _context.productServices?.getProductReviews(productId, skip.toString(), take, keyword, sort);
  });
