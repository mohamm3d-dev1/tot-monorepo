'server only';

import { z } from 'zod';
const getDynamicContent = z.object({
  placeholderName: z.optional(z.string()),
  categoryId: z.optional(z.string()),
  productId: z.optional(z.string()),
});

export const Schema = {
  getDynamicContent,
};
