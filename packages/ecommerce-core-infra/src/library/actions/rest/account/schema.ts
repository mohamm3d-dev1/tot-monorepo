'server only';

import { z } from 'zod';

const login = z.object({
  username: z.string({ error: 'username field is required' }),
  password: z.string({ error: 'password field is required' }),
});

export const Schema = {
  login,
};
