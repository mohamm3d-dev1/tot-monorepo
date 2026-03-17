'server only';

import { z } from 'zod';
import { zfd } from 'zod-form-data';

const uploadFile = zfd.formData({
  folderName: z.string().min(1),
  files: zfd.repeatableOfType(zfd.file()),
});

const deleteAsset = z.object({
  url: z.string().min(1),
});

const searchAssets = z.void().or(
  z.object({
    folderUrl: z.optional(z.string().url()),
    keyword: z.optional(z.string().min(1)),
  }),
);

const createFolder = z.object({
  name: z.string().min(1),
  parentUrl: z.optional(z.string()),
  type: z.optional(z.string()),
  url: z.optional(z.string()),
  relativeUrl: z.optional(z.string()),
});

const getFolderDetails = z.object({
  folderUrl: z.string().min(1),
});

export const Schema = {
  uploadFile,
  deleteAsset,
  createFolder,
  searchAssets,
  getFolderDetails,
};
