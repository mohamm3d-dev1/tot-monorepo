"server only";

import z from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchProductAssociations = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    tags: z.array(z.string()).optional(),
    associatedObjectIds: z.array(z.string()).optional(),
    objectType:z.string().optional(),
    objectTypes: z.array(z.string()).optional(),
    keyword: z.string().optional(),
    searchPhrase: z.string().optional(),
    languageCode: z.string().optional(),
    group: z.string().optional(),
    objectIds: z.array(z.string()).optional(),
  }).partial()
  .default({ sort: 'createdDate:desc' });

const addAssociation = z.array(z.object({
  type: z.string().optional(),
  priority: CommonSchemas.numberTransformer.optional(),
  quantity: CommonSchemas.numberTransformer.optional(),
  itemId: z.string().optional(),
  associatedObjectId: z.string().optional(),
  associatedObjectType: z.string().optional(),
  outerId: z.string().optional(),
  tags: z.array(z.string()).optional(),
  images: z.array(CommonSchemas.assetSchema).optional(),
  id:z.string().optional(),
}))

const deleteAssociation = z.object({
  id: z.string()
})

  export const Schema = {
    searchProductAssociations,
    addAssociation,
    deleteAssociation
  }