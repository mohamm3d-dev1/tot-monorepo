'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchOrder = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    statuses: CommonSchemas.stringArrayTransformer,
    fulfillmentCenterIds: CommonSchemas.stringArrayTransformer,
    endDate: z.union([z.number().min(1), z.string().min(1), z.date()]).pipe(z.coerce.date()),
    startDate: z.union([z.number().min(1), z.string().min(1), z.date()]).pipe(z.coerce.date()),
    customerMobile: z.string().min(1),
    keyword: z.string().min(1),
    customerId: z.string().min(1),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

const updateOrder = z.object({
  id: z.string().optional(),
  customerId: z.optional(z.string()),
  dynamicProperties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
  customerName: z.optional(z.string()),
  currency: z.string().optional(),
  number: z.string().optional(),
  status: z.string().optional(),
  storeId: z.string().optional(),
  discountAmount: z.number().optional(),
  isApproved: z.optional(z.boolean()),
  total: z.optional(z.number()),
  orderSource: z.optional(z.string()),
  cancelReason: z.optional(z.string()),
});

const deleteOrder = z.object({
  id: z.string(),
});

const getOrder = z.string();

export const Schema = {
  searchOrder,
  updateOrder,
  deleteOrder,
  getOrder,
};
