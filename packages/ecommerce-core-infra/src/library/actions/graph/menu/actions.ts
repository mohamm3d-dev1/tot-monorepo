'use server';

import { cache } from 'react';
import { client } from '../client';
import { Schema } from './schema';

export const getMenuList = cache(
  cache(
    client.metadata({module:"Menu", action:"getMenuList"}).inputSchema(Schema.getMenuList).action(async ({ parsedInput, ctx: { _context } }) => {
      const { keyword } = parsedInput ?? {};
      return _context.menuService?.getMenus(keyword);
    }),
  ),
);
