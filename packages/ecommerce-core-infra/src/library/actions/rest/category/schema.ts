"server only";

import { z } from "zod";
import { CommonSchemas } from "../common-schemas";

const searchCategory = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    catalogIds: z
      .string()
      .min(1)
      .transform((value) => value.split(",").map(String))
      .pipe(z.array(z.string()))
      .or(z.array(z.string()).min(1)),
    searchPhrase: z.string().min(1),
    storeId: z.string().min(1),
  })
  .partial()
  .default({ sort: "createdDate:desc" });

const addCategory = z.object({
  name: z.string().optional(),
  isActive: z.optional(z.boolean()),
  code: z.string().optional(),
  priority: z.optional(z.number()),
  outerId: z.optional(z.string()),
  taxType: z.string().optional(),
  catalogId: z.string().optional(),
  parentId: z.optional(z.string()),
  synced: z.optional(z.boolean()),
  properties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
});
const getCategory = z.object({
  id: z.string(),
});

const updateCategory = z.object({
  id: z.string().optional(),
  name: z.string().optional(),
  isActive: z.optional(z.boolean()),
  code: z.string().optional(),
  priority: z.optional(z.number()),
  outerId: z.optional(z.string()),
  taxType: z.string().optional(),
  catalogId: z.string().optional(),
  parentId: z.optional(z.string()),
  synced: z.optional(z.boolean()),
  descriptions: z.array(CommonSchemas.categoryDescriptions).optional(),
  images: z.array(CommonSchemas.assetSchema).optional(),
  seoInfos: z.array(CommonSchemas.seoInfo).optional(),
  properties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
});
const deleteCategory = z.object({
  id: z.string(),
});

export const Schema = {
  searchCategory,
  addCategory,
  updateCategory,
  deleteCategory,
  getCategory,
};
