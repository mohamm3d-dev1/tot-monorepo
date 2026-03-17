'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchChangeLogs = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    operationTypes: CommonSchemas.stringArrayTransformer,
    startDate: CommonSchemas.dateTransformer,
    endDate: CommonSchemas.dateTransformer,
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
  searchChangeLogs,
};
