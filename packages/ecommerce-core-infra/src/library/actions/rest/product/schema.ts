'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchProduct = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    catalogIds: CommonSchemas.stringArrayTransformer,
    pricelists: CommonSchemas.stringArrayTransformer,
    searchPhrase: z.string().min(1),
    storeId: z.string().min(1),
    catalogId: z.string().min(1),
    endDate: CommonSchemas.dateTransformer,
    startDate: CommonSchemas.dateTransformer,
    withHidden: CommonSchemas.booleanTransformer.default(false),
    searchInVariations: CommonSchemas.booleanTransformer.default(true),
    isFuzzySearch: CommonSchemas.booleanTransformer.default(true),
    currency: z.string().min(1),
    filter: z.string().optional(),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

const getProduct = z.object({
  id: z.string(),
  responseGroup: z.string().optional().default('Full'),
});

const addProduct = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  outerId: z.string().optional(),
  code: z.string().optional(),
  priority: z.number().optional(),
  vendor: z.string().optional(),
  taxType: z.string().optional(),
  minQuantity: z.number().optional(),
  maxQuantity: z.number().optional(),
  startDate: CommonSchemas.dateTransformer.optional(),
  endDate: CommonSchemas.dateTransformer.optional(),
  catalogId: z.string().optional(),
  categoryId: z.string().optional(),
  isActive: z.boolean().optional(),
  isBuyable: z.boolean().optional(),
  trackInventory: z.boolean().optional(),
  reviews: z.array(CommonSchemas.productReview).optional(),
  weightUnit: z.string().optional(),
  weight: z.number().optional(),
  measureUnit: z.string().optional(),
  length: CommonSchemas.stringTransformer.optional(),
  width: CommonSchemas.stringTransformer.optional(),
  height: CommonSchemas.stringTransformer.optional(),
  associations: z.array(CommonSchemas.productAssociationSchema).optional(),
  assets: z.array(CommonSchemas.assetSchema).optional(),
  images: z.array(CommonSchemas.assetSchema).optional(),
  seoInfos: z.array(CommonSchemas.seoInfo).optional(),
  mainProductId: z.string().optional(),
  titularItemId: z.string().optional(),
  seoObjectType: z.string().optional(),
  properties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
});

const deleteProduct = z.object({
  id: z.string(),
});

const updateProduct = z.object({
  id: z.string(),
  name: z.string().optional(),
  description: z.string().optional(),
  outerId: z.string().optional(),
  code: z.string().optional(),
  priority: z.number().optional(),
  vendor: z.string().optional(),
  taxType: z.string().optional(),
  minQuantity: z.number().optional(),
  maxQuantity: z.number().optional(),
  startDate: CommonSchemas.dateTransformer.optional(),
  endDate: CommonSchemas.dateTransformer.optional(),
  catalogId: z.string().optional(),
  categoryId: z.string().optional(),
  isActive: z.boolean().optional(),
  isBuyable: z.boolean().optional(),
  trackInventory: z.boolean().optional(),
  reviews: z.array(CommonSchemas.productReview).optional(),
  weightUnit: z.string().optional(),
  weight: z.number().optional(),
  measureUnit: z.string().optional(),
  length: CommonSchemas.stringTransformer.optional(),
  width: CommonSchemas.stringTransformer.optional(),
  height: CommonSchemas.stringTransformer.optional(),
  associations: z.array(CommonSchemas.productAssociationSchema).optional(),
  assets: z.array(CommonSchemas.assetSchema).optional(),
  images: z.array(CommonSchemas.assetSchema).optional(),
  seoInfos: z.array(CommonSchemas.seoInfo).optional(),
  mainProductId: z.string().optional(),
  titularItemId: z.string().optional(),
  seoObjectType: z.string().optional(),
  properties: z.array(CommonSchemas.dynamicPropertySchema.optional()).optional(),
});

const getCatalogProductProperties = z.object({
  id: z.string(),
});

export const Schema = {
  searchProduct,
  getProduct,
  addProduct,
  updateProduct,
  deleteProduct,
  getCatalogProductProperties,
};
