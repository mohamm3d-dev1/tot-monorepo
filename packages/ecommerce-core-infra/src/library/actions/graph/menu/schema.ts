'server only';

import { z } from 'zod';

const getMenuList = z.object({
  keyword: z.optional(z.string()),
});

export const Schema = {
  getMenuList,
};
