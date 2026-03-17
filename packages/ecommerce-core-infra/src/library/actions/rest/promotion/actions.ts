'use server';

import { revalidatePath } from 'next/cache';

import { Models } from '../../../../rest';

import { client } from '../client';
import { Schema } from './schema';

export const searchPromotions = client
  .metadata({ module: 'Promotion', action: 'searchPromotions' })
  .metadata({module:"Default", action:"Default"}).inputSchema(Schema.searchPromotion)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.promotionsServices?.searchPromotions(parsedInput as Models.SearchPromotionFilterInputs);
  });

export const getPromotion = client
  .metadata({ module: 'Promotion', action: 'getPromotion' })
  .metadata({module:"Default", action:"Default"}).inputSchema(Schema.getPromotionSchema)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.promotionsServices?.getPromotion(parsedInput);
  });

export const newPromotion = client
  .metadata({ module: 'Promotion', action: 'newPromotion' })
  .action(async ({ ctx: { _context } }) => {
    return await _context.promotionsServices?.newPromotion();
  });

export const createPromotion = client
  .metadata({ module: 'Promotion', action: 'createPromotion' })
  .metadata({module:"Default", action:"Default"}).inputSchema(Schema.promotionDTOSchema)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.promotionsServices?.createPromotion(parsedInput);
    if (response?.data) {
      revalidatePath('/promotion/list');
      revalidatePath('/promotion/view/[id]', 'page');
      revalidatePath('/promotion/view/new');
    }
    return response;
  });

export const updatePromotion = client
  .metadata({ module: 'Promotion', action: 'updatePromotion' })
  .metadata({module:"Default", action:"Default"}).inputSchema(Schema.promotionDTOSchema)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.promotionsServices?.updatePromotion(parsedInput);
    if (response?.data) {
      revalidatePath('/promotion/list');
      revalidatePath('/promotion/view/[id]', 'page');
      revalidatePath('/promotion/view/new');
    }
    return response;
  });

export const removePromotion = client
  .metadata({ module: 'Promotion', action: 'removePromotion' })
  .metadata({module:"Default", action:"Default"}).inputSchema(Schema.getPromotionSchema)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.promotionsServices?.removePromotion(parsedInput);
    if (response?.data) {
      revalidatePath('/promotion/list');
      revalidatePath('/promotion/view/[id]', 'page');
      revalidatePath('/promotion/view/new');
    }
    return response;
  });

export const searchPromotionsCoupon = client
  .metadata({ module: 'Promotion', action: 'searchPromotionsCoupon' })
  .metadata({module:"Default", action:"Default"}).inputSchema(Schema.searchPromotionsCoupons)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.promotionsServices?.searchPromotionsCoupons(parsedInput);
  });

export const createPromotionsCoupon = client
  .metadata({ module: 'Promotion', action: 'createPromotionsCoupon' })
  .metadata({module:"Default", action:"Default"}).inputSchema(Schema.promotionsCouponDTOSchema)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.promotionsServices?.createPromotionsCoupon(parsedInput);
    if (response?.data) {
      revalidatePath('/coupons/list');
    }
    return response;
  });

export const getPromotionsCoupon = client
  .metadata({ module: 'Promotion', action: 'getPromotionsCoupon' })
  .metadata({module:"Default", action:"Default"}).inputSchema(Schema.getPromotionsCouponDTOSchema)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.promotionsServices?.getPromotion(parsedInput);
  });

export const removePromotionsCoupon = client
  .metadata({ module: 'Promotion', action: 'removePromotionsCoupon' })
  .metadata({module:"Default", action:"Default"}).inputSchema(Schema.removePromotionsCouponDTOSchema)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.promotionsServices?.removePromotionsCoupon(parsedInput);
    if (response?.data) {
      revalidatePath('/coupons/list');
    }
    return response;
  });
