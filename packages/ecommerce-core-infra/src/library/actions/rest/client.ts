import { createSafeActionClient } from 'next-safe-action';
import { z } from 'zod';

import { Context } from '../../context';

// export class ActionError extends Error {}

export const client = createSafeActionClient({
  // By default all actions will return validation errors in the `flattened` shape.
  defaultValidationErrorsShape: 'formatted',
  // REF: https://github.com/TheEdoRan/next-safe-action/blob/main/apps/playground/src/lib/safe-action.ts
  handleServerError(error, utils) {
    const { clientInput, bindArgsClientInputs, metadata, ctx } = utils;
    // And also log it to the console.
    console.error('CUSTOM ERROR LOG FUNCTION, server error message:', error.message);
    return `${error.name}:${error.cause}:${error.message}:${error.stack}`;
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
    // Here we use a logging middleware.
    const start = Date.now();

    // Here we await the next middleware.
    const result = await next({ ctx });

    const end = Date.now();

    const durationInMs = end - start;

    const logObject: Record<string, any> = {
      start: new Date(start).toLocaleString('en-EG'),
      end: new Date(end).toLocaleString('en-EG'),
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
    const _context = await new Context().buildServiceContext();
    return next({ ctx: { _context: _context._services! } });
  });
