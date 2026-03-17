'server only';

import { z } from 'zod';

const sync = z.object({
  endpoint: z.string(),
});

export const Schema = {
  sync,
};
