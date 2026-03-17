import {
  createSafeActionClient,
  DEFAULT_SERVER_ERROR_MESSAGE,
} from "next-safe-action";
import { z } from 'zod';

import { Context } from '../../context';
import { GServiceFactory } from '../../../graph';

class ActionError extends Error {}

export const client = createSafeActionClient({
  // By default all actions will return validation errors in the `flattened` shape.
  defaultValidationErrorsShape: 'formatted',
  // REF: https://github.com/TheEdoRan/next-safe-action/blob/main/apps/playground/src/lib/safe-action.ts
  handleServerError(error, utils) {
    // And also log it to the console.
    if (error instanceof ActionError) {
      console.error('CUSTOM ERROR LOG FUNCTION, server error message:', error.message);
      return `${error.name}:${error.cause}:${error.message}:${error.stack}`;
    }
    return DEFAULT_SERVER_ERROR_MESSAGE;
  },
  defineMetadataSchema: () => {
    return z
      .object({
        module: z.string(),
        action: z.string(),
      })
      .optional();
  },
})
  .use(async ({ next, metadata, clientInput, bindArgsClientInputs, ctx }) => {
    console.log("LOGGING MIDDLEWARE");

    const startTime = performance.now();
  
    // Here we await the action execution.
    const result = await next();
  
    const endTime = performance.now();
  
    const durationInMs = endTime - startTime;

    const logObject: Record<string, any> = {
      start: new Date(startTime).toLocaleString('en-EG'),
      end: new Date(endTime).toLocaleString('en-EG'),
      durationInSeconds: durationInMs / 1000,
    };

    // console.log('--------> LOGGING FROM MIDDLEWARE:');
    // logObject.bindArgsClientInputs = bindArgsClientInputs;
    // logObject.metadata = metadata;
    // logObject.clientInput = clientInput;
    // logObject.result = result;
    // console.dir(logObject, { depth: null, sorted: true });

    // And then return the result of the awaited next middleware.
    return result;
  })
  .use(async ({ next, metadata, clientInput, bindArgsClientInputs, ctx }) => {
    const refinedRawInputs = { ...(clientInput ?? {}) } as any;
    const _context = await new Context().buildGServiceContext(refinedRawInputs?.accessToken);
    return next({ ctx: { _context: _context._g_services! ,selectedInventory: _context._g_selectedInventory} as { _context: GServiceFactory; selectedInventory?: any } });
  });
