'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchCustomer = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    keyword: z.optional(z.string()),
    deepSearch: z.optional(z.boolean().default(true)),
    outerIds: z.optional(CommonSchemas.stringArrayTransformer),
    memberId: z.optional(z.string()),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

const updateCustomer = z.object({
  id: z.optional(z.string()),
  fullName: z.optional(z.string()),
  firstName: z.optional(z.string()),
  lastName: z.optional(z.string()),
  salutation: z.optional(z.string()),
  middleName: z.optional(z.string()),
  defaultLanguage: z.optional(z.string()),
  photoUrl: z.optional(z.string()),
  iconUrl: z.optional(z.string()),
  addresses: z.optional(z.array(CommonSchemas.addressSchema)),
  name: z.optional(z.string()),
  phones: z.optional(z.array(z.string())),
  emails: z.optional(z.array(z.string())),
  birthDate: z.optional(z.date()),
  outerId: z.optional(z.string()),
  about: z.optional(z.string()),
  status: z.optional(z.string()),
  timeZone: z.optional(z.string()),
  memberType: z.optional(z.string()),
  organizations: z.optional(z.array(z.string())),
  groups: z.optional(z.array(z.string())),
  associatedOrganizations: z.optional(z.array(z.string())),
  preferredCommunication: z.optional(z.string()),
  preferredDelivery: z.optional(z.string()),
  taxPayerId: z.optional(z.string()),
  dynamicProperties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
});

const addCustomer = z.object({
  fullName: z.optional(z.string()),
  firstName: z.optional(z.string()),
  lastName: z.optional(z.string()),
  salutation: z.optional(z.string()),
  middleName: z.optional(z.string()),
  defaultLanguage: z.optional(z.string()),
  photoUrl: z.optional(z.string()),
  addresses: z.optional(z.array(CommonSchemas.addressSchema)),
  name: z.optional(z.string()),
  phones: z.optional(z.array(z.string())),
  emails: z.optional(z.array(z.string())),
  birthDate: z.optional(z.date()),
  outerId: z.optional(z.string()),
  about: z.optional(z.string()),
  iconUrl: z.optional(z.string()),
  dynamicProperties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
  status: z.optional(z.string()),
  timeZone: z.optional(z.string()),
  memberType: z.optional(z.string()),
  organizations: z.optional(z.array(z.string())),
  groups: z.optional(z.array(z.string())),
  associatedOrganizations: z.optional(z.array(z.string())),
  preferredCommunication: z.optional(z.string()),
  preferredDelivery: z.optional(z.string()),
  taxPayerId: z.optional(z.string()),
});

const getCustomerDetails = z.object({
  id: z.string(),
});

const deleteCustomer = z.object({
  id: z.string(),
});

export const Schema = {
  searchCustomer,
  deleteCustomer,
  updateCustomer,
  addCustomer,
  getCustomerDetails,
};
