'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';
import { DTO, Models } from '../../../../rest';

export const searchCatalog = client.metadata({module:"Catalog", action:"searchCatalog"}).inputSchema(Schema.searchCatalog).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.catalogServices?.searchCatalogs(parsedInput as Models.SearchCatalogFilterInputs);
});

export const addCatalog = client.metadata({module:"Catalog", action:"addCatalog"}).inputSchema(Schema.addCatalog).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.catalogServices?.addCatalog(parsedInput as any);
  if (response?.data) {
    revalidatePath('/catalogs/list');
  }
  return response;
});

export const updateCatalog = client.metadata({module:"Catalog", action:"updateCatalog"}).inputSchema(Schema.updateCatalog).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.catalogServices?.updateCatalog(parsedInput as any);
  if (response?.data) {
    revalidatePath('/catalogs/list');
  }
  return response;
});

export const deleteCatalog = client.metadata({module:"Catalog", action:"deleteCatalog"}).inputSchema(Schema.deleteCatalog).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  const response = await _context.catalogServices?.deleteCatalog(id);
  if (response?.data) {
    revalidatePath('/catalogs/list');
  }
  return response;
});

export const getCatalog = client.metadata({module:"Catalog", action:"getCatalog"}).inputSchema(Schema.getCatalog).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  return await _context.catalogServices?.getCatalog(id);
});

export const addVideo = client.metadata({module:"Catalog", action:"addVideo"}).inputSchema(Schema.addVideo).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.catalogServices?.addVideo([parsedInput]);
});

export const createVideo = client.metadata({module:"Catalog", action:"createVideo"}).inputSchema(Schema.createVideo).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.catalogServices?.createVideo(parsedInput);
});

export const searchVideo = client.metadata({module:"Catalog", action:"searchVideo"}).inputSchema(Schema.searchVideo).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.catalogServices?.searchVideos(parsedInput as Models.SearchVideoFilterInputs);
});

export const deleteVideo = client.metadata({module:"Catalog", action:"deleteVideo"}).inputSchema(Schema.deleteVideo).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  return await _context.catalogServices?.deleteVideo(id);
});

export const createCatalogProperty = client
  .metadata({module:"Catalog", action:"createCatalogProperty"}).inputSchema(Schema.createCatalogProperty)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    return await _context.catalogServices?.createCatalogProperty(id);
  });

export const addVirtualCatalogLinks = client
  .metadata({module:"Catalog", action:"addVirtualCatalogLinks"}).inputSchema(Schema.virtualCatalogLinks)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.catalogServices?.addCatalogListEntryLinks(parsedInput as DTO.ListEntryLink);
    if (response?.data) {
      revalidatePath('/catalogs/view/[id]', 'page');
    }
    return response;
  });

export const deleteCatalogLinks = client
  .metadata({module:"Catalog", action:"deleteCatalogLinks"}).inputSchema(Schema.deleteCatalogLinks)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.catalogServices?.deleteCatalogListEntryLinks(
      parsedInput as Array<any>,
    );
    if (response?.data) {
      revalidatePath('/catalogs/view/[id]', 'page');
    }
    return response;
  });
