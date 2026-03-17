'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';

export const uploadFile = client.metadata({module:"Asset", action:"uploadFile"}).inputSchema(Schema.uploadFile).action(async ({ parsedInput, ctx: { _context } }) => {
  const { files, folderName } = parsedInput;
  return await _context.assetService?.uploadFile(folderName, files);
});

export const deleteAsset = client.metadata({module:"Asset", action:"deleteAsset"}).inputSchema(Schema.deleteAsset).action(async ({ parsedInput, ctx: { _context } }) => {
  const { url } = parsedInput;
  const response = await _context.assetService?.deleteAsset(url);
  if (response?.data) {
    revalidatePath('/asset');
  }
  return response;
});

export const searchAssets = client.metadata({module:"Asset", action:"searchAssets"}).inputSchema(Schema.searchAssets).action(async ({ parsedInput, ctx: { _context } }) => {
  const { folderUrl, keyword } = parsedInput || {};
  return await _context.assetService?.searchAssets(folderUrl, keyword);
});

export const createFolder = client.metadata({module:"Asset", action:"createFolder"}).inputSchema(Schema.createFolder).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.assetService?.createFolder(parsedInput);
});

export const getFolderDetails = client
  .metadata({module:"Asset", action:"getFolderDetails"}).inputSchema(Schema.getFolderDetails)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { folderUrl } = parsedInput;
    return await _context.assetService?.getFolderDetails(folderUrl);
  });
