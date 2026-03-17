import { NextRequest, NextResponse } from 'next/server';
import { getTranslations } from 'next-intl/server';
import { z } from 'zod';
import { appRegx, Utils } from '@tot/ui';
import { GContracts } from '@tot/core';

import { getLocale } from '../../helper/utils';
import { withContentType } from '../../helper/withContentType';
import {
  getRateLimitInfo,
  rateLimiterOptions,
  updateRateLimits,
  withIPRateLimiter,
} from '../../helper/withIPRateLimiter';
import { withXMobApi } from '../../helper/withXMobApi';
import { BookingData, sendBookCatering } from '@/helpers/smtp';

const submitCateringForm = async (request: NextRequest) => {
  const locale = getLocale(request);
  const t = await getTranslations({ namespace: 'bookCatering', locale });

  let rateLimitInfo = await getRateLimitInfo(request);
  const ignoreNumberRegex = /^(?!\s+$)[\p{Script=Arabic}\p{Script=Latin} ]+$/u;

  const zodValidationSchema = z.object({
    firstName: Utils.zSanitizedString(
      z
        .string({ error: t('requiredFirstName') })
        .regex(ignoreNumberRegex, { error: t('numberError') })
        .min(3)
        .max(128),
    ),
    lastName: Utils.zSanitizedString(
      z
        .string({ error: t('requiredLastName') })
        .regex(ignoreNumberRegex, { error: t('numberError') })
        .min(3)
        .max(128),
    ),
    region: Utils.zSanitizedString(
      z
        .string({ error: t('requiredRegion') })
        .min(3)
        .max(128),
    ),
    phone: Utils.zSanitizedString(
      z
        .string({ error: t('requiredPhone') })
        .regex(appRegx.PhoneRegExp, { error: t('invalidPhone') }),
    ),
    city: Utils.zSanitizedString(z.string({ error: t('requiredCity') })),
    building: Utils.zSanitizedString(z.string({ error: t('requiredBuildingNumber') })),
    floor: Utils.zSanitizedString(z.string({ error: t('requiredFloorNumber') })),
    flat: Utils.zSanitizedString(z.string({ error: t('requiredFlatNumber') })),
    address: Utils.zSanitizedString(z.string({ error: t('requiredAddress') })),
    date: z.iso.date({ error: t('requiredDate') }),
    time: z.iso.time({ error: t('requiredTime') }),
    details: Utils.zSanitizedString(z.string({ error: t('requiredDetails') })),
  });

  try {
    // Parse and validate request body
    let body: BookingData;
    try {
      body = await request.json();
    } catch (exception) {
      console.error('Error processing request:', { request, exception });

      // Update rate limits for error response (give more trials for server errors)
      await updateRateLimits(request, 400);

      return NextResponse.json(
        {
          error: {
            code: 'CATERING_FORM_INVALID_JSON_PAYLOAD',
            message: t('emailSentError'),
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

      const errors = safeBody.error.issues.map((issue) => ({
        code: issue.path.join('.'),
        message: issue.message,
      }));

      return NextResponse.json(
        {
          error: {
            code: 'CATERING_FORM_INVALID_JSON_PAYLOAD_SCHEMA',
            message: t('emailSentError'),
            trace: errors,
          },
        } as GContracts.Result<boolean>,
        {
          status: 422,
          headers: rateLimitInfo,
        },
      );
    }

    const sanitizedData = safeBody.data;

    const res = await sendBookCatering(sanitizedData);
    if (res) {
      // Update rate limits for successful request
      await updateRateLimits(request, 200);

      // Get updated rate limit info
      rateLimitInfo = await getRateLimitInfo(request);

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
    } else {
      console.error('Error processing request:', { request, error: 'Failed to send email' });

      // Update rate limits for error response (give more trials for server errors)
      await updateRateLimits(request, 503);

      return NextResponse.json(
        {
          error: {
            code: 'CATERING_FORM_ERROR',
            message: t('emailSentError'),
          },
        } as GContracts.Result<boolean>,
        {
          status: 503,
          headers: {
            'Retry-After': '30',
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
          code: 'CATERING_FORM_ERROR',
          message: 'Internal server error. An error occurred while submitting form data.',
        },
      } as GContracts.Result<boolean>,
      {
        status: 500,
        headers: {
          'Retry-After': '30',
          ...rateLimitInfo,
        },
      },
    );
  }
};

// OPTIONS method for CORS preflight
export const OPTIONS = rateLimiterOptions;

export const POST = withContentType(
  withXMobApi(withIPRateLimiter(submitCateringForm)),
  'application/json',
);
