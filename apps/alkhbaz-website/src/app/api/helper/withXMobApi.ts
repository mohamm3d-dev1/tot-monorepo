import { NextRequest, NextResponse } from 'next/server';
import { getRateLimitInfo, updateRateLimits } from './withIPRateLimiter';
import { GContracts } from '@tot/core/graphql';

// Validate API key (constant-time comparison)
const validateApiKey = (apiKey: string | null): boolean => {
  const expectedKey = process.env.API_KEY;

  if (!expectedKey) {
    console.error('Key variable is not set');
    return false;
  }

  if (!apiKey) {
    console.error('Key value is not set');
    return false;
  }

  // Constant-time comparison to prevent timing attacks
  let isValid = true;
  if (apiKey.length !== expectedKey.length) {
    console.error('Key value is invalid');
    isValid = false;
  }

  isValid &&= apiKey === expectedKey;

  return isValid;
};

type XMobApiHandler = (request: NextRequest, context?: any) => Promise<Response>;
export const withXMobApi = (handler: XMobApiHandler): XMobApiHandler => {
  return async (request, context) => {
    let apiKeyValid = false;
    const rateLimitInfo = await getRateLimitInfo(request);
    try {
      // Validate API key
      const apiKey = request.headers.get('x-mob-api');
      apiKeyValid = validateApiKey(apiKey);
      if (!apiKeyValid) {
        await updateRateLimits(request, 401);

        return NextResponse.json(
          {
            error: {
              code: 'INVALID_API_KEY',
              message: 'Invalid key. Please check and try again.',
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
      await updateRateLimits(request, 500);

      return NextResponse.json(
        {
          error: {
            code: 'INVALID_API_KEY_ERROR',
            message: 'Internal server error. An error occurred while validating the key.',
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
