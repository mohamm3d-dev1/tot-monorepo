'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';
import { Models } from '../../../../rest';

export const searchRole = client.metadata({module:"Role", action:"searchRole"}).inputSchema(Schema.searchRole).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.roleServices?.searchRoles(parsedInput as Models.SearchRoleFilterInputs);
});

export const addRole = client.metadata({module:"Role", action:"addRole"}).inputSchema(Schema.addRole).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.roleServices?.addRole(parsedInput);
  if (response?.data) {
    revalidatePath('/roles/list');
  }
  return response;
});

export const updateRole = client.metadata({module:"Role", action:"updateRole"}).inputSchema(Schema.updateRole).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.roleServices?.updateRole(parsedInput);
  if (response?.data) {
    revalidatePath('/roles/list');
  }
  return response;
});

export const deleteRole = client.metadata({module:"Role", action:"deleteRole"}).inputSchema(Schema.deleteRole).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  const response = await _context.roleServices?.deleteRole(id);
  if (response?.data) {
    revalidatePath('/roles/list');
  }
  return response;
});

export const searchPermissions = client.metadata({module:"Role", action:"searchPermissions"}).action(async ({ ctx: { _context } }) => {
  return await _context.roleServices?.searchPermissions();
});

export const getRoleDetails = client
  .metadata({module:"Role", action:"getRoleDetails"}).inputSchema(Schema.getRoleDetails)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { roleName } = parsedInput;
    return await _context.roleServices?.getRoleDetails(roleName);
  });
