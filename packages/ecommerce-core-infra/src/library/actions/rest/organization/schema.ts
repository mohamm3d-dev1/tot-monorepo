'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchOrganization = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    keyword: z.string().min(1),
    deepSearch: z.boolean().default(true),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

export const Schema = {
  searchOrganization,
};
