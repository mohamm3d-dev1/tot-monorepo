'use server';

import { client } from '../client';
import { Schema } from './schema';
import { Models } from '../../../../rest';

export const searchNotificationCenter = client
  .metadata({module:"Notification Center", action:"searchNotificationCenter"}).inputSchema(Schema.searchNotificationCenter)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.notificationCenterService?.searchNotifications(
      parsedInput as Models.SearchNotificationsFilterInputs,
    );
  });
