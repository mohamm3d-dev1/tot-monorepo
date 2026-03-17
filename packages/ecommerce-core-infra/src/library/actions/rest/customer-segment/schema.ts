import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchCustomerSegment = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    keyword: z.string().min(1).optional(),
    deepSearch: z.boolean().default(true).optional(),
    isActive: CommonSchemas.booleanTransformer.optional(),
    responseGroup: z.string().optional(),
    objectType: z.string().optional(),
    objectTypes: z.array(z.string().min(1)).optional(),
    objectIds: z.array(z.string().min(1)).optional(),
    searchPhrase: z.string().optional(),
    languageCode: z.string().optional(),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

const updateCustomerSegment = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  isActive: z.boolean().optional(),
  userGroup: z.string().optional(),
  storeIds: z.array(z.string()).optional(),
  id: z.string(),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
});

const addCustomerSegment = z.object({
  name: z.string().optional(),
  description: z.string().optional(),
  isActive: z.boolean().optional(),
  userGroup: z.string().optional(),
  storeIds: z.array(z.string()).optional(),
  startDate: z.date().optional(),
  endDate: z.date().optional(),
});

const deleteCustomerSegment = z.object({
  id: z.string(),
});

export const Schema = {
  searchCustomerSegment,
  updateCustomerSegment,
  addCustomerSegment,
  deleteCustomerSegment,
};
