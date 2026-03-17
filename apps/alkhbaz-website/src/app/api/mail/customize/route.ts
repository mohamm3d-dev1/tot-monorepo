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
import { sendBookDesign } from '@/helpers/smtp';

const submitCustomizeForm = async (request: NextRequest) => {
  const locale = getLocale(request);
  const t = await getTranslations({ namespace: 'bookCatering', locale });

  let rateLimitInfo = await getRateLimitInfo(request);

  const ignoreNumberRegex = /^(?!\s+$)[\p{Script=Arabic}\p{Script=Latin} ]+$/u;
  const MAX_UPLOAD_SIZE = 2 * 1024 * 1024; // 2MB
  const ACCEPTED_IMAGE_TYPES = ['image/png', 'image/jpeg', 'image/jpg', 'image/webp'];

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
    type: Utils.zSanitizedString(z.string({ error: t('requiredType') })),
    building: Utils.zSanitizedString(z.string({ error: t('requiredBuildingNumber') })),
    floor: Utils.zSanitizedString(z.string({ error: t('requiredFloorNumber') })),
    flat: Utils.zSanitizedString(z.string({ error: t('requiredFlatNumber') })),
    address: Utils.zSanitizedString(z.string({ error: t('requiredAddress') })),
    date: z.iso.date({ error: t('requiredDate') }),
    time: z.iso.time({ error: t('requiredTime') }),
    size: Utils.zSanitizedString(z.string({ error: t('requiredSize') })),
    details: Utils.zSanitizedString(z.string({ error: t('requiredDetails') })),
    image: z.optional(
      z
        .instanceof(File)
        .refine((file) => file.size <= MAX_UPLOAD_SIZE, `Max image size is 2MB.`)
        .refine(
          (file) => ACCEPTED_IMAGE_TYPES.includes(file.type),
          `Only ${ACCEPTED_IMAGE_TYPES.map((ext) => ext.replace('image/', '.')).join(',')} formats are supported.`,
        ),
    ),
  });

  try {
    // Parse and validate request body
    let body: any;
    let uploadedFile: File | null = null;
    try {
      body = await request.formData();
      uploadedFile = body.get('image') as File | null;
      body = Object.fromEntries(body.entries());
    } catch (exception) {
      console.error('Error processing request:', { request, exception });

      // Update rate limits for error response (give more trials for server errors)
      await updateRateLimits(request, 400);

      return NextResponse.json(
        {
          error: {
            code: 'CUSTOMIZE_FORM_INVALID_JSON_PAYLOAD',
            message: t('emailSentError'),
          },
        } as GContracts.Result<boolean>,
        {
          status: 400,
          headers: rateLimitInfo,
        },
      );
    }

    //body.image = body.get('image') as File | null;
    console.log('Received body:', body);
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
            code: 'CUSTOMIZE_FORM_INVALID_JSON_PAYLOAD_SCHEMA',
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

    const payload: any = { ...sanitizedData };

    if (uploadedFile) {
      // 2. Convert the File/Blob to a Node.js Buffer
      // 'file' here is a File object, which can be converted to an ArrayBuffer
      const arrayBuffer = await uploadedFile.arrayBuffer();
      const buffer = Buffer.from(arrayBuffer);

      // 3. Convert the Buffer to a Base64 string
      const base64String = buffer.toString('base64');

      // const dataUrlString = `data:${mimeType};base64,${base64String}`;
      payload.image = {
        name: uploadedFile.name,
        type: uploadedFile.type || 'application/octet-stream',
        data: base64String,
      };
    }

    const res = await sendBookDesign(payload);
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
            code: 'CUSTOMIZE_FORM_ERROR',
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
          code: 'CUSTOMIZE_FORM_ERROR',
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
  withXMobApi(withIPRateLimiter(submitCustomizeForm)),
  'multipart/form-data',
);
