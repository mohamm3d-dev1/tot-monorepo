'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchNotificationCenter = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    notificationType: z.string().min(1),
    status: z.string().min(1),
    objectType: z.string().min(1),
    objectTypes: CommonSchemas.stringArrayTransformer,
    objectIds: CommonSchemas.stringArrayTransformer,
    keyword: z.string().min(1),
    searchPhrase: z.string().min(1),
    languageCode: z.string().min(1),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

export const Schema = {
  searchNotificationCenter,
};
