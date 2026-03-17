'use server';

import { client } from '../client';
import { Schema } from './schema';
import { Models } from '../../../../rest';

export const searchOrganization = client
  .metadata({module:"Organization", action:"searchOrganization"}).inputSchema(Schema.searchOrganization)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.organizationServices?.searchOrganizations(
      parsedInput as Models.SearchOrganizationFilterInputs,
    );
  });
