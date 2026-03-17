'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchStore = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    keyword: z.string().min(1),
  })
  .partial()
  .default({ sort: 'name:desc' });

const getStore = z.object({ id: z.string().min(1) });

export const Schema = {
  searchStore,
  getStore,
};
