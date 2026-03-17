'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchEmployee = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    keyword: z.optional(z.string()),
    deepSearch: z.optional(z.boolean().default(true)),
    outerIds: z.optional(CommonSchemas.stringArrayTransformer),
    memberId: z.optional(z.string()),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

const updateEmployee = z.object({
  id: z.optional(z.string()),
  firstName: z.optional(z.string()),
  lastName: z.optional(z.string()),
  middleName: z.optional(z.string()),
  birthDate: z.optional(z.date()),
  outerId: z.optional(z.string()),
  status: z.optional(z.string()),
  defaultLanguage: z.optional(z.string()),
  timeZone: z.optional(z.string()),
  memberType: z.optional(z.string()),
  addresses: z.optional(z.array(CommonSchemas.addressSchema)),
  phones: z.optional(z.array(z.string())),
  emails: z.optional(z.array(z.string())),
  organizations: z.optional(
    z
      .string()
      .transform(value => value.split(',').map(String))
      .pipe(z.array(z.string()))
      .or(z.array(z.string())),
  ),
  dynamicProperties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
});

const addEmployee = z.object({
  firstName: z.optional(z.string()),
  lastName: z.optional(z.string()),
  middleName: z.optional(z.string()),
  birthDate: z.optional(z.date()),
  outerId: z.optional(z.string()),
  status: z.optional(z.string()),
  defaultLanguage: z.optional(z.string()),
  timeZone: z.optional(z.string()),
  memberType: z.optional(z.string()),
  addresses: z.optional(z.array(CommonSchemas.addressSchema)),
  phones: z.optional(z.array(z.string())),
  emails: z.optional(z.array(z.string())),
  organizations: z.optional(
    z
      .string()
      .min(1)
      .transform(value => value.split(',').map(String))
      .pipe(z.array(z.string()))
      .or(z.array(z.string()).min(1)),
  ),
  dynamicProperties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
});

const deleteEmployee = z.object({
  id: z.string(),
});

const getEmployeeDetails = z.object({
  id: z.string(),
});

export const Schema = {
  searchEmployee,
  updateEmployee,
  deleteEmployee,
  addEmployee,
  getEmployeeDetails,
};
