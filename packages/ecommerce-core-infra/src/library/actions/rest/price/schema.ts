'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchPriceList = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    currencies: z
      .string()
      .min(1)
      .transform(value => value.split(',').map(String))
      .pipe(z.array(z.string()))
      .or(z.array(z.string()).min(1)),
    keyword: z.string().min(1),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

const searchPriceListProducts = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    productIds: z.optional(z.array(z.string())),
    priceListIds: z.optional(z.array(z.string())),
    priceListId: z.optional(z.string()),
    productId: z.optional(z.string()),
    modifiedSince: z.optional(z.date()),
    objectType: z.optional(z.string()),
    groupByProducts: z.optional(z.boolean()),
    objectTypes: z.optional(z.array(z.string())),
    objectIds: z.optional(z.array(z.string())),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

const searchPriceAssignment = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    currencies: z
      .string()
      .min(1)
      .transform(value => value.split(',').map(String))
      .pipe(z.array(z.string()))
      .or(z.array(z.string()).min(1)),
    keyword: z.string().min(1),
    catalogIds: CommonSchemas.stringArrayTransformer,
    storeIds: CommonSchemas.stringArrayTransformer,
    priceListIds: CommonSchemas.stringArrayTransformer,
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

const addPriceList = z.object({
  name: z.optional(z.string()),
  currency: z.optional(z.string()),
  description: z.optional(z.string()),
});

const updatePriceList = z.object({
  id: z.optional(z.string()),
  name: z.optional(z.string()),
  currency: z.optional(z.string()),
  description: z.optional(z.string()),
});

const deletePriceList = z.object({
  id: z.string(),
});

const addPriceAssignment = z.object({
  name: z.optional(z.string()),
  pricelistId: z.optional(z.string()),
  catalogId: z.optional(z.string()),
  storeId: z.optional(z.string()),
  currency: z.optional(z.string()),
  priority: z.optional(z.number()),
  description: z.optional(z.string()),
  startDate: z.optional(z.date()),
  endDate: z.optional(z.date()),
  dynamicExpression: CommonSchemas.conditionTreeSchema.optional(),
});

const updatePriceAssignment = z.object({
  id: z.optional(z.string()),
  name: z.optional(z.string()),
  pricelistId: z.optional(z.string()),
  catalogId: z.optional(z.string()),
  storeId: z.optional(z.string()),
  currency: z.optional(z.string()),
  priority: z.optional(z.number()),
  description: z.optional(z.string()),
  startDate: z.optional(z.date()),
  endDate: z.optional(z.date()),
  dynamicExpression: CommonSchemas.conditionTreeSchema.optional(),
});

const deletePriceAssignment = z.object({
  id: z.string(),
});
const deletePriceListProducts = z.object({
  id: z.string(),
  priceListId: z.string(),
});

const getProductPriceWidgets = z.object({
  productId: z.string({ error: 'Product id is required ' }),
  catalogId: z.string({ error: 'Catalog id is required ' }),
});

const getProductPriceLists = z.string({ error: 'Product id is required ' });

const addProductPriceList = z.object({
  productId: z.string({ error: 'Product id is required ' }),
  product: CommonSchemas.productSchema,
  prices: z.array(CommonSchemas.priceSchema),
});

const updateProductPriceList = z.object({
  productId: z.string({ error: 'Product id is required ' }),
  product: CommonSchemas.productSchema,
  prices: z.array(CommonSchemas.priceSchema),
});

const deleteProductPriceList = z.object({
  id: z.string(),
});

const getPriceAssignment = z.object({
  id: z.string(),
});

const getPriceList = z.object({
  id: z.string(),
});

const newPriceAssignment = z.any();

export const Schema = {
  searchPriceList,
  searchPriceAssignment,
  updatePriceList,
  deletePriceList,
  addPriceList,
  updatePriceAssignment,
  deletePriceAssignment,
  addPriceAssignment,
  getProductPriceWidgets,
  getProductPriceLists,
  addProductPriceList,
  updateProductPriceList,
  deleteProductPriceList,
  getPriceAssignment,
  newPriceAssignment,
  searchPriceListProducts,
  deletePriceListProducts,
  getPriceList,
};
