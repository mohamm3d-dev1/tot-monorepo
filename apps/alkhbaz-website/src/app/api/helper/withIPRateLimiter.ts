import { NextRequest, NextResponse } from 'next/server';
import { RateLimiterMemory, RateLimiterRes, IRateLimiterRes } from 'rate-limiter-flexible';
import { GContracts } from '@tot/core/graphql';

// Separate rate limiters for different scenarios
const rateLimiters = {
  // Strict limiter for successful requests (200)
  success: new RateLimiterMemory({
    points: 1, // 1 requests
    duration: 180, // per 180 seconds
    blockDuration: 300, // Block for 5 minutes if limit exceeded
  }),

  // More lenient limiter for failed requests (non-200)
  failed: new RateLimiterMemory({
    points: 5, // 5 requests (more generous)
    duration: 60, // per 60 seconds
    blockDuration: 120, // Block for 2 minutes if limit exceeded
  }),

  // Global IP limiter for all requests
  global: new RateLimiterMemory({
    points: 25, // 25 total requests
    duration: 300, // per 5 minutes
    blockDuration: 600, // Block for 10 minutes
  }),
};

// Helper function to get client identifier
const getClientIdentifier = (request: NextRequest): string => {
  const ip =
    (request as any).ip ||
    request.headers.get('x-forwarded-for') ||
    request.headers.get('x-real-ip') ||
    'anonymous';

  return `ip:${ip}:path:${request.nextUrl.pathname}`;
};

// Helper function to safely consume rate limiter points
const consumeRateLimiter = async (
  limiter: RateLimiterMemory,
  key: string,
): Promise<{ success: boolean; res?: RateLimiterRes; error?: any }> => {
  try {
    const res = await limiter.consume(key);
    return { success: true, res };
  } catch (error) {
    // Check if it's a RateLimiterRes (rate limit exceeded)
    if (error instanceof Error) {
      // Regular error
      return { success: false, error: error.message };
    } else if (error && typeof error === 'object' && 'msBeforeNext' in error) {
      // RateLimiterRes object
      return { success: false, res: error as RateLimiterRes };
    }
    return { success: false, error };
  }
};

// Helper function to safely get rate limiter info
const getRateLimiterInfo = async (
  limiter: RateLimiterMemory,
  key: string,
): Promise<IRateLimiterRes | null> => {
  try {
    return await limiter.get(key);
  } catch (error) {
    console.warn('Failed to get rate limiter info:', error);
    return null;
  }
};

// Check rate limiting with flexible rules
const checkRateLimits = async (
  request: NextRequest,
): Promise<{
  isLimited: boolean;
  limiterType?: 'success' | 'failed' | 'apiKey' | 'global';
  retryAfter?: number;
  remainingPoints?: number;
}> => {
  const clientId = getClientIdentifier(request);

  try {
    // 1. Check global IP limiter
    const globalRes = await consumeRateLimiter(rateLimiters.global, `global:${clientId}`);

    if (globalRes.success && globalRes.res)
      return {
        isLimited: false,
        remainingPoints: globalRes.res.remainingPoints,
      };
    else if (globalRes.res) {
      return {
        isLimited: true,
        limiterType: 'global',
        retryAfter: Math.ceil(globalRes.res.msBeforeNext / 1000),
        remainingPoints: 0,
      };
    }
    return {
      isLimited: true,
      limiterType: 'global',
      retryAfter: 60,
      remainingPoints: 0,
    };
  } catch (rateLimiterRes) {
    const res = rateLimiterRes as RateLimiterRes;

    let limiterType: 'success' | 'failed' | 'apiKey' | 'global' = 'global';

    // Determine which limiter blocked the request
    if (res.consumedPoints > rateLimiters.global.points) {
      limiterType = 'global';
    }

    return {
      isLimited: true,
      limiterType,
      retryAfter: Math.ceil(res.msBeforeNext / 1000),
      remainingPoints: 0,
    };
  }
};

// Get rate limit info for response headers
export const getRateLimitInfo = async (
  request: NextRequest,
): Promise<{
  'X-RateLimit-Limit': string;
  'X-RateLimit-Remaining': string;
  'X-RateLimit-Reset': string;
  'X-RateLimit-Policy': string;
}> => {
  const clientId = getClientIdentifier(request);

  try {
    // Get info from both success and failed limiters
    const successInfo = await getRateLimiterInfo(rateLimiters.success, `success:${clientId}`);
    const failedInfo = await getRateLimiterInfo(rateLimiters.failed, `failed:${clientId}`);

    /// Choose the most restrictive remaining points
    let remainingPoints = rateLimiters.success.points;
    let msBeforeNext = 60000; // Default 60 seconds

    if (successInfo) {
      remainingPoints = successInfo.remainingPoints!;
      msBeforeNext = successInfo.msBeforeNext!; // Fixed for success limiter
    }

    if (failedInfo && (failedInfo.remainingPoints ?? 0) < remainingPoints) {
      remainingPoints = failedInfo.remainingPoints!;
      msBeforeNext = failedInfo.msBeforeNext!; // Fixed for failed limiter
    }
    // Policy header explaining the rate limiting strategy
    const policy = `success=${rateLimiters.success.points};w=${rateLimiters.success.duration};failed=${rateLimiters.failed.points};w=${rateLimiters.failed.duration};block=${rateLimiters.success.blockDuration}`;

    return {
      'X-RateLimit-Limit': rateLimiters.success.points.toString(),
      'X-RateLimit-Remaining': remainingPoints.toString(),
      'X-RateLimit-Reset': Math.ceil(msBeforeNext / 1000).toString(),
      'X-RateLimit-Policy': policy,
    };
  } catch (error) {
    console.warn('Failed to get rate limit info:', error);
    return {
      'X-RateLimit-Limit': rateLimiters.success.points.toString(),
      'X-RateLimit-Remaining': rateLimiters.success.points.toString(),
      'X-RateLimit-Reset': '60',
      'X-RateLimit-Policy': `success=${rateLimiters.success.points};w=${rateLimiters.success.duration};failed=${rateLimiters.failed.points};w=${rateLimiters.failed.duration};block=${rateLimiters.success.blockDuration}`,
    };
  }
};

// Update rate limits after response
export const updateRateLimits = async (
  request: NextRequest,
  statusCode: number,
): Promise<{
  updated: boolean;
  details?: {
    success?: RateLimiterRes;
    failed?: RateLimiterRes;
  };
}> => {
  const clientId = getClientIdentifier(request);
  const details: any = {};

  try {
    if (statusCode === 200) {
      // For successful requests, consume from success limiter
      const successConsumedValues = await consumeRateLimiter(
        rateLimiters.success,
        `success:${clientId}`,
      );
      console.log('Success limiter consumed values:', successConsumedValues);
      if (successConsumedValues.success && successConsumedValues.res)
        details.success = successConsumedValues.res;
    } else if (statusCode >= 300 || statusCode < 200) {
      // For client errors, consume from failed limiter
      const failConsumedValues = await consumeRateLimiter(
        rateLimiters.failed,
        `failed:${clientId}`,
      );
      console.log('Failed limiter consumed values:', failConsumedValues);
      if (failConsumedValues.success && failConsumedValues.res)
        details.failed = failConsumedValues.res;
    }

    return {
      updated: true,
      details: Object.keys(details).length > 0 ? details : undefined,
    };
  } catch (error) {
    // Silently handle rate limiter errors - don't fail the main request
    console.warn('Rate limiter update error:', error);
    // This catch block should only handle unexpected errors, not RateLimiterRes objects
    if (error instanceof Error) {
      console.warn('Rate limiter update error (unexpected):', error.message);
    }
    return {
      updated: false,
    };
  }
};

type RateLimiterHandler = (request: NextRequest, context?: any) => Promise<Response>;

export const withIPRateLimiter = (handler: RateLimiterHandler): RateLimiterHandler => {
  return async (request, context) => {
    let rateLimitInfo: any = null;
    try {
      // Get rate limit info for headers
      rateLimitInfo = await getRateLimitInfo(request);

      // Check rate limits before processing
      const rateLimitCheck = await checkRateLimits(request);

      if (rateLimitCheck.isLimited || rateLimitInfo['X-RateLimit-Remaining'] === '0') {
        const retryAfter = rateLimitCheck.retryAfter || rateLimitInfo['X-RateLimit-Reset'] || 60;
        return NextResponse.json(
          {
            error: {
              code: 'RATE_LIMIT_EXCEEDED',
              message: 'Rate limit exceeded. Please try again later.',
              exception: {
                retryAfter: retryAfter,
                limitType: rateLimitCheck.limiterType,
              },
            },
          } as GContracts.Result<boolean>,
          {
            status: 429,
            headers: {
              'Retry-After': retryAfter.toString(),
              'X-RateLimit-Limit': rateLimitInfo['X-RateLimit-Limit'],
              'X-RateLimit-Remaining': '0',
              'X-RateLimit-Reset': retryAfter.toString(),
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
            code: 'RATE_LIMITER_ERROR',
            message: 'Internal server error. An error occurred while processing the rate limiter.',
            exception: {
              retryAfter: rateLimiters.global.duration,
              limitType: 'global',
            },
          },
        } as GContracts.Result<boolean>,
        {
          status: 500,
          headers: {
            'Retry-After': rateLimiters.global.duration.toString(),
            ...rateLimitInfo,
          },
        },
      );
    }
    return handler(request, context);
  };
};

export const rateLimiterOptions = async () => {
  return NextResponse.json(
    {},
    {
      status: 200,
      headers: {
        'Access-Control-Allow-Origin': process.env.STORE_FRONT_DOMAIN || '*',
        'Access-Control-Allow-Methods': 'POST, OPTIONS',
        'Access-Control-Allow-Headers':
          'Content-Type, x-mob-api, X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset',
        'Access-Control-Max-Age': '86400',
        'Access-Control-Expose-Headers':
          'X-RateLimit-Limit, X-RateLimit-Remaining, X-RateLimit-Reset, Retry-After',
      },
    },
  );
};

/*
Methods: https://github.com/animir/node-rate-limiter-flexible/wiki/API-methods
Options: https://github.com/animir/node-rate-limiter-flexible/wiki/Options
RateLimiterMemory = {
      points: 6, // Maximum number of points can be consumed over duration. Limiter compares this number with number of consumed points by key to reject or resolve an action.
      duration: 1, // Number of seconds before consumed points are reset, starting from the time of the first consumed point on a key. Points will be reset every second if the duration is set to 1 second.
      msDuration: 0,
      blockDuration: 0, // If blockDuration is a positive number and more points are consumed than available, the limiter prolongs points lifetime for blockDuration seconds. It rejects further consume calls for that key during this blockDuration time.
      msBlockDuration: 0,
      execEvenly: false,
      execEvenlyMinDelayMs: 0,
      keyPrefix: '',
      getKey: function (key: string | number): string {
          throw new Error('Function not implemented.');
      },
      parseKey: function (rlKey: string): string {
          throw new Error('Function not implemented.');
      },
      consume: function (key: string | number, pointsToConsume?: number, options?: { [key: string]: any; }): Promise<RateLimiterRes> {
          throw new Error('Function not implemented.');
      },
      penalty: function (key: string | number, points?: number, options?: { [key: string]: any; }): Promise<RateLimiterRes> {
          throw new Error('Function not implemented.');
      },
      reward: function (key: string | number, points?: number, options?: { [key: string]: any; }): Promise<RateLimiterRes> {
          throw new Error('Function not implemented.');
      },
      get: function (key: string | number, options?: { [key: string]: any; }): Promise<RateLimiterRes | null> {
          throw new Error('Function not implemented.');
      },
      set: function (key: string | number, points: number, secDuration: number, options?: { [key: string]: any; }): Promise<RateLimiterRes> {
          throw new Error('Function not implemented.');
      },
      block: function (key: string | number, secDuration: number, options?: { [key: string]: any; }): Promise<RateLimiterRes> {
          throw new Error('Function not implemented.');
      },
      delete: function (key: string | number, options?: { [key: string]: any; }): Promise<boolean> {
          throw new Error('Function not implemented.');
      }
  };
*/
