'use server';

import { Models } from '../../../../rest';
import { client } from '../client';
import { Schema } from './schema';
import { revalidatePath } from 'next/cache';

export const searchDictionaryItems = client
  .metadata({module:"Dynamic Property", action:"searchDictionaryItems"}).inputSchema(Schema.searchDictionaryItems)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { objectType, propertyId, type } = parsedInput;
    return await _context.dynamicPropertyServices?.searchDictionaryItems(
      propertyId,
      objectType as Models.DynamicPropertyTypes,
      type,
    );
  });

export const updateDictionaryItems = client
  .metadata({module:"Dynamic Property", action:"updateDictionaryItems"}).inputSchema(Schema.createDictionaryItems)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { objectType, propertyId, data, type } = parsedInput;
    return await _context.dynamicPropertyServices?.createDictionaryItems(
      type,
      data,
      propertyId,
      objectType as Models.DynamicPropertyTypes,
    );
  });
export const deleteDictionaryItem = client
  .metadata({module:"Dynamic Property", action:"deleteDictionaryItem"}).inputSchema(Schema.deleteDictionaryItem)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { objectType, propertyId, dictionaryId, type } = parsedInput;
    return await _context.dynamicPropertyServices?.deleteDictionaryItem(
      dictionaryId,
      type,
      objectType as Models.DynamicPropertyTypes,
      propertyId,
    );
  });

export const searchCatalogDictionaryItems = client
  .metadata({module:"Dynamic Property", action:"searchCatalogDictionaryItems"}).inputSchema(Schema.searchCatalogDictionaryItems)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.dynamicPropertyServices?.searchCatalogDictionaryItems(parsedInput);
  });

export const searchDynamicProperties = client
  .metadata({module:"Dynamic Property", action:"searchDynamicProperties"}).inputSchema(Schema.searchDynamicProperties)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.dynamicPropertyServices?.searchDynamicProperties(parsedInput);
  });

export const deleteDynamicProperty = client
  .metadata({module:"Dynamic Property", action:"deleteDynamicProperty"}).inputSchema(Schema.deleteDynamicProperty)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { objectType, propertyId, type } = parsedInput;
    const response = await _context.dynamicPropertyServices?.deleteDynamicProperties(
      objectType as Models.DynamicPropertyTypes,
      propertyId,
      type,
    );
    if (response?.data) {
      revalidatePath('/attributes/[type]/[id]', 'page');
    }
    return response;
  });

export const updateDynamicProperty = client
  .metadata({module:"Dynamic Property", action:"updateDynamicProperty"}).inputSchema(Schema.updateDynamicProperty)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { data, type } = parsedInput;
    const response = await _context.dynamicPropertyServices?.updateDynamicProperties(data, type);
    if (response?.data) {
      revalidatePath('/attributes/[type]/[id]', 'page');
    }
    return response;
  });

export const addDynamicProperty = client
  .metadata({module:"Dynamic Property", action:"addDynamicProperty"}).inputSchema(Schema.createDynamicProperty)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { data, type } = parsedInput;
    const response = await _context.dynamicPropertyServices?.createDynamicProperties(data, type);
    if (response?.data) {
      revalidatePath('/attributes/[type]/[id]', 'page');
    }
    return response;
  });
export const getLanguagesForDynamicProperties = client
  .metadata({module:"Dynamic Property", action:"getLanguagesForDynamicProperties"}).inputSchema(Schema.getLanguagesForDynamicProperties)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { type, id } = parsedInput;
    if (type === 'catalog' && id) {
      const data = await _context.catalogServices?.getCatalog(id);
      if (data?.data) return data.data.languages?.map((l: any) => ({ languageCode: l.languageCode }));
    } else {
      const data = await _context.settingServices?.getLanguages();
      if (data?.data) return data.data.allowedValues.map((l: any) => ({ locale: l }));
    }
  });

export const getDynamicProperties = client.metadata({module:"Dynamic Property", action:"getDynamicProperties"}).action(async ({ ctx: { _context } }) => {
  return await _context.dynamicPropertyServices?.getDynamicProperties();
});
