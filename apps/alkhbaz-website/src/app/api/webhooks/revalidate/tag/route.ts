import { GContracts } from '@tot/core';
import { revalidateTag } from 'next/cache';
import { NextRequest, NextResponse } from 'next/server';
import { z } from 'zod';

import { withContentType } from '../../../helper/withContentType';
import {
  getRateLimitInfo,
  updateRateLimits,
  withIPRateLimiter,
} from '../../../helper/withIPRateLimiter';
import { withXHeader } from '../../../helper/withXHeader';

const revalidateTagHandler = async (request: NextRequest) => {
  let rateLimitInfo = await getRateLimitInfo(request);
  const zodValidationSchema = z.object({
    tags: z.array(z.string()),
  });
  try {
    // Parse and validate request body
    let body: Array<string>;
    try {
      body = await request.json();
    } catch (exception) {
      console.error('Error processing request:', { request, exception });

      // Update rate limits for error response (give more trials for server errors)
      await updateRateLimits(request, 400);

      return NextResponse.json(
        {
          error: {
            code: 'INVALID_REQUEST',
            message: 'Invalid Request.',
          },
        } as GContracts.Result<boolean>,
        {
          status: 400,
          headers: rateLimitInfo,
        },
      );
    }
    // Validate EmailData structure
    const safeBody = zodValidationSchema.safeParse(body);
    if (!safeBody.success) {
      await updateRateLimits(request, 422);
      safeBody.error.issues.map((issue) => ({
        code: issue.path.join('.'),
        message: issue.message,
      }));

      return NextResponse.json(
        {
          error: {
            code: 'INVALID_REQUEST',
            message: 'Invalid Request.',
          },
        } as GContracts.Result<boolean>,
        {
          status: 422,
          headers: rateLimitInfo,
        },
      );
    }

    const sanitizedData = safeBody.data;

    try {
      sanitizedData.tags.forEach((tag) =>
        revalidateTag(tag, {
          expire: 0,
        }),
      );
      // Get updated rate limit info actionUpdateTagHandler
      rateLimitInfo = await getRateLimitInfo(request);
      // Update rate limits for successful request
      await updateRateLimits(request, 200);
      return NextResponse.json(
        {
          data: true,
        } as GContracts.Result<boolean>,
        {
          status: 200,
          headers: {
            'Cache-Control': 'no-store, max-age=0',
            'X-Content-Type-Options': 'nosniff',
            'X-Frame-Options': 'DENY',
            ...rateLimitInfo,
          },
        },
      );
    } catch (error) {
      console.error('Error processing request:', { request, error });

      // Update rate limits for error response (give more trials for server errors)
      await updateRateLimits(request, 500);

      return NextResponse.json(
        {
          error: {
            code: 'CATERING_FORM_ERROR',
            message: 'Internal server error. An error occurred while submitting form data.',
          },
        } as GContracts.Result<boolean>,
        {
          status: 500,
          headers: {
            'Retry-After': '30',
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
          code: 'CATERING_FORM_ERROR',
          message: 'Internal server error. An error occurred while submitting form data.',
        },
      } as GContracts.Result<boolean>,
      {
        status: 500,
        headers: {
          'Retry-After': '30',
        },
      },
    );
  }
};
//withXHeader
export const POST = withContentType(
  withXHeader(withIPRateLimiter(revalidateTagHandler), 'x-tot-data', 'assets-changed'),
  'application/json',
);
