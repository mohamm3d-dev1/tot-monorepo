'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';

export const login = client.metadata({module:"Account", action:"login"}).inputSchema(Schema.login).action(async ({ parsedInput, ctx: { _context } }) => {
  const { username, password } = parsedInput;
  const result = await _context.accountServices?.login(username, password);
  if (result?.data?.accessToken) revalidatePath('/');
  return result;
});
