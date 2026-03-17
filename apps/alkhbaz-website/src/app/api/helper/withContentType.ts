import { NextRequest, NextResponse } from 'next/server';
import { getRateLimitInfo, updateRateLimits } from './withIPRateLimiter';
import { GContracts } from '@tot/core/graphql';

type ContentTypeHandler = (request: NextRequest, context?: any) => Promise<Response>;
export const withContentType = (handler: ContentTypeHandler, type: string): ContentTypeHandler => {
  return async (request, context) => {
    const rateLimitInfo = await getRateLimitInfo(request);
    try {
      // Validate content type
      const contentType = request.headers.get('content-type');
      if (!contentType || !contentType.includes(type)) {
        await updateRateLimits(request, 415);

        return NextResponse.json(
          {
            error: {
              code: 'INVALID_CONTENT_TYPE',
              message: 'Invalid content type. Please check and try again.',
            },
          } as GContracts.Result<boolean>,
          {
            status: 415,
            headers: {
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
            code: 'INVALID_CONTENT_TYPE_ERROR',
            message: 'Internal server error. An error occurred while validating the content type.',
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
