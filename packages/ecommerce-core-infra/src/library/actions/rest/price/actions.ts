'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';
import { DTO, Models } from '../../../../rest';

export const searchPriceAssignment = client
  .metadata({module:"Price", action:"SearchPriceAssignment"}).inputSchema(Schema.searchPriceAssignment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.priceServices?.searchPriceAssignments(
      parsedInput as Models.SearchPriceAssignmentFilterInputs,
    );
  });

export const searchPriceList = client
  .metadata({module:"Price", action:"SearchPriceList"}).inputSchema(Schema.searchPriceList)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.priceServices?.searchPriceLists(parsedInput as Models.SearchPriceListFilterInputs);
  });

export const searchPriceListProducts = client
  .metadata({module:"Price", action:"SearchPriceListProducts"}).inputSchema(Schema.searchPriceListProducts)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.priceServices?.searchPriceListProducts(
      parsedInput as Models.SearchPriceListProductsFilterInputs,
    );
  });

export const getCurrencies = client.metadata({module:"Price", action:"GetCurrencies"}).action(async ({ ctx: { _context } }) => {
  return await _context.priceServices?.getCurrencies();
});

export const addPriceList = client.metadata({module:"Price", action:"AddPriceList"}).inputSchema(Schema.addPriceList).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.priceServices?.addPriceList(parsedInput);
  if (response?.data) {
    revalidatePath('/price-list/list');
  }
  return response;
});

export const updatePriceList = client
  .metadata({module:"Price", action:"UpdatePriceList"}).inputSchema(Schema.updatePriceList)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.priceServices?.updatePriceList(parsedInput);
    if (response?.data) {
      revalidatePath('/price-list/list');
    }
    return response;
  });

export const deletePriceList = client
  .metadata({module:"Price", action:"DeletePriceList"}).inputSchema(Schema.deletePriceList)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    const response = await _context.priceServices?.deletePriceList(id);
    if (response?.data) {
      revalidatePath('/price-list/list');
    }
    return response;
  });

export const addPriceAssignment = client
  .metadata({module:"Price", action:"AddPriceAssignment"}).inputSchema(Schema.addPriceAssignment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.priceServices?.addPriceAssignment(parsedInput);
    if (response?.data) {
      revalidatePath('/price-assignments/list');
    }
    return response;
  });

export const updatePriceAssignment = client
  .metadata({module:"Price", action:"UpdatePriceAssignment"}).inputSchema(Schema.updatePriceAssignment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.priceServices?.updatePriceAssignment(parsedInput);
    if (response?.data) {
      revalidatePath('/price-assignments/list');
    }
    return response;
  });

export const deletePriceAssignment = client
  .metadata({module:"Price", action:"DeletePriceAssignment"}).inputSchema(Schema.deletePriceAssignment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    const response = await _context.priceServices?.deletePriceAssignment(id);
    if (response?.data) {
      revalidatePath('/price-assignments/list');
    }
    return response;
  });

export const getProductPriceWidgets = client
  .metadata({module:"Price", action:"GetProductPriceWidgets"}).inputSchema(Schema.getProductPriceWidgets)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { productId, catalogId } = parsedInput;
    return await _context.priceServices?.getProductPriceWidget(productId, catalogId);
  });

export const getProductPriceLists = client
  .metadata({module:"Price", action:"GetProductPriceLists"}).inputSchema(Schema.getProductPriceLists)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.priceServices?.getProductPriceLists(parsedInput);
  });

export const addProductPriceList = client
  .metadata({module:"Price", action:"AddProductPriceList"}).inputSchema(Schema.addProductPriceList)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.priceServices?.addProductPriceLists(
      parsedInput as Partial<DTO.IProductPriceDTO>,
      parsedInput.productId,
    );
    if (response?.data) {
      revalidatePath('/products/view');
    }
    return response;
  });

export const updateProductPriceLists = client
  .metadata({module:"Price", action:"UpdateProductPriceLists"}).inputSchema(Schema.updateProductPriceList)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.priceServices?.updateProductPriceLists(
      parsedInput as Partial<DTO.IProductPriceDTO>,
      parsedInput.productId,
    );
    if (response?.data) {
      revalidatePath('/products/view');
    }
    return response;
  });

export const deleteProductPriceLists = client
  .metadata({module:"Price", action:"DeleteProductPriceLists"}).inputSchema(Schema.deleteProductPriceList)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    const response = await _context.priceServices?.deleteProductPriceLists(id);
    if (response?.data) {
      revalidatePath('/products/view');
    }
    return response;
  });

export const deletePriceListProducts = client
  .metadata({module:"Price", action:"DeletePriceListProducts"}).inputSchema(Schema.deletePriceListProducts)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id, priceListId } = parsedInput;
    const response = await _context.priceServices?.deletePriceListProducts(id, priceListId);
    if (response?.data) {
      revalidatePath('/price-lists/view');
    }
    return response;
  });

export const getPriceAssignment = client
  .metadata({module:"Price", action:"GetPriceAssignment"}).inputSchema(Schema.getPriceAssignment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    return await _context.priceServices?.getPriceAssignment(id);
  });

export const getPriceList = client.metadata({module:"Price", action:"GetPriceList"}).inputSchema(Schema.getPriceList).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  return await _context.priceServices?.getPriceList(id);
});

export const newPriceAssignment = client
  .metadata({module:"Price", action:"NewPriceAssignment"}).inputSchema(Schema.newPriceAssignment)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.priceServices?.newPriceAssignment();
  });
