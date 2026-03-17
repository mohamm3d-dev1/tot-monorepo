'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';
import { Models } from '../../../../rest';

export const searchUser = client.metadata({module:"User", action:"searchUser"}).inputSchema(Schema.searchUser).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.userServices?.searchUsers(parsedInput as Models.SearchUserFilterInputs);
});

export const addUser = client.metadata({module:"User", action:"addUser"}).inputSchema(Schema.addUser).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.userServices?.addUser(parsedInput);
  if (response?.data) {
    revalidatePath('/users/list');
  }
  return response;
});

export const updateUser = client.metadata({module:"User", action:"updateUser"}).inputSchema(Schema.updateUser).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.userServices?.updateUser(parsedInput);
  if (response?.data) {
    revalidatePath('/users/list');
  }
  return response;
});

export const deleteUser = client.metadata({module:"User", action:"deleteUser"}).inputSchema(Schema.deleteUser).action(async ({ parsedInput, ctx: { _context } }) => {
  const { name } = parsedInput;
  const response = await _context.userServices?.deleteUser(name);
  if (response?.data) {
    revalidatePath('/users/list');
  }
  return response;
});

export const resetUserPassword = client
  .metadata({module:"User", action:"resetUserPassword"}).inputSchema(Schema.resetUserPassword)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { userName, forcePasswordChangeOnNextSignIn, newPassword } = parsedInput;
    return await _context.userServices?.resetUserPassword({ forcePasswordChangeOnNextSignIn, newPassword }, userName);
  });

export const getUserDetailsById = client
  .metadata({module:"User", action:"getUserDetailsById"}).inputSchema(Schema.getUserDetailsById)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    return await _context.userServices?.getUserDetailsById(id);
  });

export const getUserDetailsByUsername = client
  .metadata({module:"User", action:"getUserDetailsByUsername"}).inputSchema(Schema.getUserDetailsByUsername)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { username } = parsedInput;
    return await _context.userServices?.getUserDetailsByUsername(username);
  });

export const updateUserLock = client
  .metadata({module:"User", action:"updateUserLock"}).inputSchema(Schema.updateUserLock)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id, lock } = parsedInput;
    return await _context.userServices?.updateUserLock(id, lock);
  });

export const isUserLocked = client.metadata({module:"User", action:"isUserLocked"}).inputSchema(Schema.isUserLocked).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  return await _context.userServices?.isUserLocked(id);
});
