'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchSetting = z.void();

const getSetting = z.object({
  name: z.string().min(1),
});

export const Schema = {
  searchSetting,
  getSetting,
};
