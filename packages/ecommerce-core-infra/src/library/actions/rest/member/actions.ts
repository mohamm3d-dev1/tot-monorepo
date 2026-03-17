'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';
import { Models } from '../../../../rest';

export const searchMembers = client.metadata({module:"Member", action:"searchMembers"}).inputSchema(Schema.searchMembers).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.memberService?.searchMembers(parsedInput as Models.SearchMemberFilterInputs);
});

export const addMember = client.metadata({module:"Member", action:"addMember"}).inputSchema(Schema.addMember).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.memberService?.addMember(parsedInput as any);
  if (response?.data) {
    revalidatePath('/vendors/list');
  }
  return response;
});
export const updateMember = client.metadata({module:"Member", action:"updateMember"}).inputSchema(Schema.updateMember).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.memberService?.updateMember(parsedInput as any);
  if (response?.data) {
    revalidatePath('/vendors/list');
  }
  return response;
});

export const deleteMember = client.metadata({module:"Member", action:"deleteMember"}).inputSchema(Schema.deleteMember).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  const response = await _context.memberService?.deleteMember(id);
  if (response?.data) {
    revalidatePath('/vendors/list');
  }
  return response;
});

export const getMemberDetails = client
  .metadata({module:"Member", action:"getMemberDetails"}).inputSchema(Schema.getMemberDetails)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    return await _context.memberService?.getMemberDetails(id);
  });
