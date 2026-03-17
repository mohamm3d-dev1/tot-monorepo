'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchMembers = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    keyword: z.string().min(1),
    searchPhrase: z.string().min(1),
    languageCode: z.string().min(1),
    deepSearch: z.boolean(),
    memberType: z.string().min(1),
    memberTypes: z.array(z.string().min(1)),
    group: z.string().min(1),
    groups: z.array(z.string().min(1)),
    memberId: z.string().min(1),
    businessCategory: z.optional(z.string()),
    outerIds: CommonSchemas.stringArrayTransformer,
    responseGroup: z.string().min(1),
    objectType: z.string().min(1),
    objectTypes: z.array(z.string().min(1)),
    objectIds: z.array(z.string().min(1)),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

const updateMember = z.object({
  id: z.optional(z.string()),
  addresses: z.optional(z.array(CommonSchemas.addressSchema)),
  name: z.optional(z.string()),
  phones: z.optional(z.array(z.string())),
  emails: z.optional(z.array(z.string())),
  outerId: z.optional(z.string()),
  status: z.optional(z.string()),
  businessCategory: z.optional(z.string()),
  memberType: z.optional(z.string()),
  dynamicProperties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
  logoUrl: z.optional(z.string()),
  groupName: z.optional(z.string()),
  siteUrl: z.optional(z.string()),
  description: z.optional(z.string()),
  groups: z.optional(z.array(z.string())),
  seoInfos: z.array(CommonSchemas.seoInfo).optional(),
});

const addMember = z.object({
  addresses: z.optional(z.array(CommonSchemas.addressSchema)),
  name: z.optional(z.string()),
  phones: z.optional(z.array(z.string())),
  emails: z.optional(z.array(z.string())),
  outerId: z.optional(z.string()),
  status: z.optional(z.string()),
  dynamicProperties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
  memberType: z.optional(z.string()),
  businessCategory: z.optional(z.string()),

  logoUrl: z.optional(z.string()),
  groupName: z.optional(z.string()),
  siteUrl: z.optional(z.string()),
  groups: z.optional(z.array(z.string())),
  description: z.optional(z.string()),
});

const getMemberDetails = z.object({
  id: z.string(),
});

const deleteMember = z.object({
  id: z.string(),
});

export const Schema = {
  searchMembers,
  updateMember,
  deleteMember,
  getMemberDetails,
  addMember,
};
