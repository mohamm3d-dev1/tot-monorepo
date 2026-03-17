"server only";

import { z } from "zod";
import { CommonSchemas } from "../common-schemas";

export enum ownerTypes {
  Product = "Product",
}

const searchCatalog = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    catalogIds: z
      .string()
      .min(1)
      .transform((value) => value.split(",").map(String))
      .pipe(z.array(z.string()))
      .or(z.array(z.string()).min(1)),
    keyword: z.string().min(1),
  })
  .partial()
  .default({ sort: "createdDate:desc" });

const addCatalog = z.object({
  name: z.string().min(1),
  languages: z.array(CommonSchemas.language),
  isVirtual: z.boolean().optional(),
  defaultLanguage: z.optional(CommonSchemas.language),
  properties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
});

const updateCatalog = z.object({
  name: z.string().min(1),
  isVirtual: z.boolean().optional(),
  languages: z.array(CommonSchemas.language),
  id: z.string(),
  defaultLanguage: z.optional(CommonSchemas.language),
  properties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
});

const getCatalog = z.object({
  id: z.string(),
});

const deleteCatalog = z.object({
  id: z.string(),
});

const deleteVideo = z.object({
  id: z.string(),
});

const createCatalogProperty = z.object({
  id: z.string(),
});

const addVideo = z.object({
  contentUrl: z.string(),
  ownerId: z.string(),
  ownerType: z.string(),
  languageCode: z.string().optional(),
  name: z.string().optional(),
  description: z.string().optional(),
  sortOrder: z.number().optional(),
  uploadDate: z.string().optional(),
  thumbnailUrl: z.string().optional(),
  embedUrl: z.string().optional(),
  duration: z.string().optional(),
  createdDate: z.date().optional(),
  modifiedDate: z.date().optional(),
  createdBy: z.string().optional(),
  modifiedBy: z.string().optional(),
  id: z.string().optional(),
});
const createVideo = z.object({
  contentUrl: z.string(),
  ownerId: z.string(),
  ownerType: z.nativeEnum(ownerTypes),
  languageCode: z.string().optional(),
});

const searchVideo = z.object({
  ownerIds: z.array(z.string()),
  ownerType: z.nativeEnum(ownerTypes),
});

const virtualCatalogLinks = z.array(CommonSchemas.listEntryLinks);

const deleteCatalogLinks = z.array(CommonSchemas.listEntryLinks);

export const Schema = {
  searchCatalog,
  addCatalog,
  updateCatalog,
  deleteCatalog,
  addVideo,
  searchVideo,
  deleteVideo,
  createVideo,
  getCatalog,
  virtualCatalogLinks,
  deleteCatalogLinks,
  createCatalogProperty,
};
