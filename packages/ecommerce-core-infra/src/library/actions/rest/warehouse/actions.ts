'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';
import { Models, DTO } from '../../../../rest';

export const searchWarehouse = client
  .metadata({module:"Warehouse", action:"searchWarehouse"}).inputSchema(Schema.searchWarehouse)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.warehouseServices?.searchWarehouses(parsedInput as Models.SearchWarehouseFilterInputs);
  });

export const addWarehouse = client.metadata({module:"Warehouse", action:"addWarehouse"}).inputSchema(Schema.addWarehouse).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.warehouseServices?.addWarehouse(parsedInput as any);
  if (response?.data) {
    revalidatePath('/warehouses/list');
  }
  return response;
});

export const updateWarehouse = client
  .metadata({module:"Warehouse", action:"updateWarehouse"}).inputSchema(Schema.updateWarehouse)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.warehouseServices?.updateWarehouse(parsedInput as any);
    if (response?.data) {
      revalidatePath('/warehouses/list');
    }
    return response;
  });
export const getWarehouse = client.metadata({module:"Warehouse", action:"getWarehouse"}).inputSchema(Schema.getWarehouse).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  return await _context.warehouseServices?.getWarehouse(id);
});

export const deleteWarehouse = client
  .metadata({module:"Warehouse", action:"deleteWarehouse"}).inputSchema(Schema.deleteWarehouse)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    const response = await _context.warehouseServices?.deleteWarehouse(id);
    if (response?.data) {
      revalidatePath('/warehouses/list');
    }
    return response;
  });

export const getProductFulfillmentCenters = client
  .metadata({module:"Warehouse", action:"getProductFulfillmentCenters"}).inputSchema(Schema.getProductFulfillmentCenters)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.warehouseServices?.getProductFulfillmentCenters(parsedInput);
  });
export const addProductFulfillmentCenter = client
  .metadata({module:"Warehouse", action:"addProductFulfillmentCenter"}).inputSchema(Schema.addProductFulfillmentCenter)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.warehouseServices?.addProductFulfillmentCenters(
      parsedInput.productId,
      parsedInput as Partial<DTO.IProductFulfillmentCenterDTO>,
    );
    if (response?.data) {
      revalidatePath('/products/view');
    }
    return response;
  });

export const updateProductFulfillmentCenter = client
  .metadata({module:"Warehouse", action:"updateProductFulfillmentCenter"}).inputSchema(Schema.updateProductFulfillmentCenter)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.warehouseServices?.updateProductFulfillmentCenters(
      parsedInput.productId,
      parsedInput as Partial<DTO.IProductFulfillmentCenterDTO>,
    );
    if (response?.data) {
      revalidatePath('/products/view');
    }
    return response;
  });

export const deleteProductFulfillmentCenter = client
  .metadata({module:"Warehouse", action:"deleteProductFulfillmentCenter"}).inputSchema(Schema.deleteProductFulfillmentCenter)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.warehouseServices?.deleteProductFulfillmentCenters(
      parsedInput.productId,
      parsedInput as Partial<DTO.IProductFulfillmentCenterDTO>,
    );
    if (response?.data) {
      revalidatePath('/products/view');
    }
    return response;
  });
