'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchUser = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    roles: z
      .string()
      .min(1)
      .transform(value => value.split(',').map(String))
      .pipe(z.array(z.string()))
      .or(z.array(z.string()).min(1)),
    memberIds: z
      .string()
      .min(1)
      .transform(value => value.split(',').map(String))
      .pipe(z.array(z.string()))
      .or(z.array(z.string()).min(1)),
    keyword: z.string().min(1),
    memberId: z.string().min(1),
    onlyUnlocked: z.boolean().default(false),
    lasLoginDate: CommonSchemas.dateTransformer,
    modifiedSinceDate: CommonSchemas.dateTransformer,
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

const addUser = z.object({
  emailConfirmed: z.boolean().optional(),
  isAdministrator: z.boolean().optional(),
  phoneNumberConfirmed: z.boolean().optional(),
  email: z.string().email().optional(),
  roles: z.optional(z.array(CommonSchemas.role)),
  phoneNumber: z.string().optional(),
  userName: z.string().optional(),
  password: z.string().optional(),
  status: z.string().optional(),
  userType: z.string().optional(),
  memberId: z.string().optional(),
});

const updateUser = z.object({
  id: z.string().optional(),
  emailConfirmed: z.boolean().optional(),
  isAdministrator: z.boolean().optional(),
  phoneNumberConfirmed: z.boolean().optional(),
  lockoutEnabled: z.boolean().optional(),
  email: z.string().email().optional(),
  roles: z.optional(z.array(CommonSchemas.role)),
  phoneNumber: z.string().optional(),
  userName: z.string().optional(),
  password: z.string().optional(),
  status: z.string().optional(),
  userType: z.string().optional(),
  memberId: z.string().optional(),
});

const deleteUser = z.object({
  name: z.string(),
});

const resetUserPassword = z.object({
  userName: z.string(),
  newPassword: z.string().optional(),
  forcePasswordChangeOnNextSignIn: z.boolean().optional(),
});

const getUserDetailsById = z.object({
  id: z.string(),
});

const getUserDetailsByUsername = z.object({
  username: z.string(),
});
const updateUserLock = z.object({
  id: z.string(),
  lock: z.enum(['lock', 'unlock']),
});

const isUserLocked = z.object({
  id: z.string(),
});

export const Schema = {
  searchUser,
  addUser,
  updateUser,
  deleteUser,
  resetUserPassword,
  getUserDetailsById,
  getUserDetailsByUsername,
  updateUserLock,
  isUserLocked,
};
