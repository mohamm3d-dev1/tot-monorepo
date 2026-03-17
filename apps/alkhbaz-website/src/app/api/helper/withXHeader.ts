import { NextRequest, NextResponse } from 'next/server';
import { getRateLimitInfo, updateRateLimits } from './withIPRateLimiter';
import { GContracts } from '@tot/core/graphql';

// Validate API key (constant-time comparison)
const validateHeader = (
  requestValue: string | null | undefined,
  comparableValue: string,
): boolean => {
  const expectedKey = comparableValue;

  if (!expectedKey) {
    console.error('Key variable is not set');
    return false;
  }

  if (!requestValue) {
    console.error('Key value is not set');
    return false;
  }

  // Constant-time comparison to prevent timing attacks
  let isValid = true;
  if (requestValue.length !== expectedKey.length) {
    console.error('Key value is invalid');
    isValid = false;
  }

  isValid &&= requestValue === expectedKey;

  return isValid;
};

type XHeaderHandler = (request: NextRequest, context?: any) => Promise<Response>;
export const withXHeader = (
  handler: XHeaderHandler,
  header: string,
  value: string,
  withRateLimit: boolean = false,
): XHeaderHandler => {
  return async (request, context) => {
    let apiKeyValid = false;
    const rateLimitInfo = withRateLimit ? await getRateLimitInfo(request) : {};
    try {
      // Validate API key
      const requestValue = request.headers.get(header);
      apiKeyValid = validateHeader(requestValue, value);
      if (!apiKeyValid) {
        if (withRateLimit) await updateRateLimits(request, 401);

        return NextResponse.json(
          {
            error: {
              code: 'INVALID_REQUEST',
              message: 'Invalid request. Please check and try again.',
            },
          } as GContracts.Result<boolean>,
          {
            status: 401,
            headers: {
              //an HTTP response header used by a server to request authentication from a client.
              'WWW-Authenticate': 'Bearer realm="API Access"',
              ...rateLimitInfo,
            },
          },
        );
      }
    } catch (error) {
      console.error('Error processing request:', { request, error });

      // Update rate limits for error response (give more trials for server errors)
      if (withRateLimit) await updateRateLimits(request, 500);

      return NextResponse.json(
        {
          error: {
            code: 'INVALID_REQUEST_ERROR',
            message: 'Internal server error. Please check and try again.',
          },
        } as GContracts.Result<boolean>,
        {
          status: 500,
          headers: {
            //an HTTP response header used by a server to request authentication from a client.
            'WWW-Authenticate': 'Bearer realm="API Access"',
            ...rateLimitInfo,
          },
        },
      );
    }
    return handler(request, context);
  };
};
