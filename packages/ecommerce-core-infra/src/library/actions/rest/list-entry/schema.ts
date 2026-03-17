'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchListEntries = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    keyword: z.string().optional(),
    catalogId: z.string().optional(),
    categoryId: z.string().optional(),
    catalogIds: z.array(z.string()).optional(),
    categoryIds: z.array(z.string()).optional(),
    objectTypes: z.array(z.string()).optional(),
    searchInVariations: z.boolean().optional(),
    objectType: z.string().optional(),
    mainProductId:z.string().optional(),
    searchInChildren:z.boolean().optional(),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

export const Schema = {
  searchListEntries,
};
