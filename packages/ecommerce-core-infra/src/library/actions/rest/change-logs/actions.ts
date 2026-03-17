'use server';

import { client } from '../client';
import { Schema } from './schema';
import { Models } from '../../../../rest';

export const searchChangeLogs = client
  .metadata({module:"Change Logs", action:"searchChangeLogs"}).inputSchema(Schema.searchChangeLogs)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.changeLogsService?.searchChangeLogs(parsedInput as Models.SearchChangeLogFilterInputs);
  });
