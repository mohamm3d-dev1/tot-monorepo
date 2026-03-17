'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchRole = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    keyword: z.string().min(1),
  })
  .partial()
  .default({ sort: 'name:desc' });

const addRole = z.object({
  name: z.optional(z.string()),
  permissions: z.optional(z.array(CommonSchemas.permission)),
  description: z.optional(z.string()),
});

const updateRole = z.object({
  id: z.optional(z.string()),
  name: z.optional(z.string()),
  permissions: z.optional(z.array(CommonSchemas.permission)),
  description: z.optional(z.string()),
});

const deleteRole = z.object({
  id: z.string(),
});

const getRoleDetails = z.object({
  roleName: z.string(),
});

export const Schema = {
  searchRole,
  deleteRole,
  updateRole,
  addRole,
  getRoleDetails,
};
