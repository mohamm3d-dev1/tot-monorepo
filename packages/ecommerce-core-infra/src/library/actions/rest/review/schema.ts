'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

export enum entityTypes {
  Product = 'Product',
  Vendor = 'Vendor',
}

const searchReview = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    entityIds: z.string().array().optional(),
    entityType: z.nativeEnum(entityTypes).optional(),
    reviewStatus: z.string().array().optional(),
    storeId: z.string().optional(),
    startDate: z.string().optional(),
    endDate: z.string().optional(),
    startRating: z.number().optional(),
    endRating: z.number().optional(),
    userId: z.string().optional(),
    objectType: z.string().optional(),
    objectTypes: z.string().array().optional(),
    objectIds: z.string().array().optional(),
    keyword: z.string().optional(),
    searchPhrase: z.string().optional(),
    languageCode: z.string().optional(),
  })
  .partial()
  .default({ sort: 'name:desc' });

const deleteReview = z.object({
  ids: z.array(z.string()),
});
const updateReviewStatus = z.object({
  id: z.string(),
  reviewStatus: z.enum(['reset', 'approve', 'reject']),
});

export const Schema = {
  searchReview,
  deleteReview,
  updateReviewStatus,
};
