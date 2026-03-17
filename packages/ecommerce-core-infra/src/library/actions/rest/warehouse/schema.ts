'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchWarehouse = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    keyword: z.string().min(1),
    deepSearch: z.boolean().default(true),
    outerId: z.string().min(1),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

const addWarehouse = z.object({
  name: z.optional(z.string()),
  description: z.optional(z.string()),
  shortDescription: z.optional(z.string()),
  geoLocation: z.optional(z.string()),
  address: z.optional(CommonSchemas.address),
  dynamicProperties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
});
const updateWarehouse = z.object({
  id: z.optional(z.string()),
  name: z.optional(z.string()),
  dynamicProperties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
  description: z.optional(z.string()),
  shortDescription: z.optional(z.string()),
  outerId: z.optional(z.string()),
  geoLocation: z.optional(z.string()),
  address: z.optional(CommonSchemas.address),
});
const getWarehouse = z.object({
  id: z.string(),
});

const deleteWarehouse = z.object({
  id: z.string(),
});

const getProductFulfillmentCenters = z.string();

const addProductFulfillmentCenter = z.object({
  productId: z.string({ error: 'Product id is required ' }),
  fulfillmentCenterId: z.optional(z.string()),
  fulfillmentCenterName: z.optional(z.string()),
  inStockQuantity: z.optional(z.number()),
  reservedQuantity: z.optional(z.number()),
  preorderQuantity: z.optional(z.number()),
  reorderMinQuantity: z.optional(z.number()),
  backorderQuantity: z.optional(z.number()),
  allowBackorder: z.optional(z.boolean()),
  allowPreorder: z.optional(z.boolean()),
  inTransit: z.optional(z.number()),
  preorderAvailabilityDate: z.optional(CommonSchemas.dateTransformer),
  backorderAvailabilityDate: z.optional(CommonSchemas.dateTransformer),
  status: z.enum(['Disabled', 'Enabled', 'Ignored']).optional(),
  outerId: z.optional(z.string()),
  fulfillmentCenter: z.optional(CommonSchemas.fulfillmentCenterSchema),
});

const deleteProductFulfillmentCenter = z.object({
  productId: z.string({ error: 'Product id is required ' }),
  fulfillmentCenterId: z.optional(z.string()),
  fulfillmentCenterName: z.optional(z.string()),
  inStockQuantity: z.optional(z.number()),
  reservedQuantity: z.optional(z.number()),
  preorderQuantity: z.optional(z.number()),
  reorderMinQuantity: z.optional(z.number()),
  backorderQuantity: z.optional(z.number()),
  allowBackorder: z.optional(z.boolean()),
  allowPreorder: z.optional(z.boolean()),
  inTransit: z.optional(z.number()),
  preorderAvailabilityDate: z.optional(CommonSchemas.dateTransformer),
  backorderAvailabilityDate: z.optional(CommonSchemas.dateTransformer),
  status: z.enum(['Disabled', 'Enabled', 'Ignored']).optional(),
  outerId: z.optional(z.string()),
  fulfillmentCenter: z.optional(CommonSchemas.fulfillmentCenterSchema),
  id: z.optional(z.string()),
});

const updateProductFulfillmentCenter = z.object({
  productId: z.string({ error: 'Product id is required ' }),
  fulfillmentCenterId: z.optional(z.string()),
  fulfillmentCenterName: z.optional(z.string()),
  inStockQuantity: z.optional(z.number()),
  reservedQuantity: z.optional(z.number()),
  preorderQuantity: z.optional(z.number()),
  reorderMinQuantity: z.optional(z.number()),
  backorderQuantity: z.optional(z.number()),
  allowBackorder: z.optional(z.boolean()),
  allowPreorder: z.optional(z.boolean()),
  inTransit: z.optional(z.number()),
  preorderAvailabilityDate: z.optional(CommonSchemas.dateTransformer),
  backorderAvailabilityDate: z.optional(CommonSchemas.dateTransformer),
  status: z.enum(['Disabled', 'Enabled', 'Ignored']).optional(),
  outerId: z.optional(z.string()),
  fulfillmentCenter: z.optional(CommonSchemas.fulfillmentCenterSchema),
  id: z.optional(z.string()),
});

export const Schema = {
  searchWarehouse,
  addWarehouse,
  updateWarehouse,
  deleteWarehouse,
  getProductFulfillmentCenters,
  updateProductFulfillmentCenter,
  deleteProductFulfillmentCenter,
  addProductFulfillmentCenter,
  getWarehouse,
};
