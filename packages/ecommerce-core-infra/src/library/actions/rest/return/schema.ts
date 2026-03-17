'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchReturns = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    orderId: z.string(),
    objectType: z.string(),
    objectTypes: z.array(z.string()),
    objectIds: z.array(z.string()),
    keyword: z.string(),
    searchPhrase: z.string(),
    languageCode: z.string(),
  })
  .partial()
  .default({ sort: 'name:desc' });

export const Schema = {
  searchReturns,
};
