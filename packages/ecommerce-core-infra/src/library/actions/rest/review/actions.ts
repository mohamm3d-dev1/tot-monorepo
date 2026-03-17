'use server';

import { revalidatePath } from 'next/cache';

import { Models } from '../../../../rest';

import { client } from '../client';
import { Schema } from './schema';

export const searchReview = client.metadata({module:"Review", action:"searchReview"}).inputSchema(Schema.searchReview).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.reviewService?.searchReviews(parsedInput as Models.SearchReviewFilterInputs);
});
export const deleteReview = client.metadata({module:"Review", action:"deleteReview"}).inputSchema(Schema.deleteReview).action(async ({ parsedInput, ctx: { _context } }) => {
  const { ids } = parsedInput;
  const response = await _context.reviewService?.deleteReview(ids);
  if (response?.data) {
    revalidatePath('/reviews/list');
  }
  return response;
});
export const updateReviewStatus = client
  .metadata({module:"Review", action:"updateReviewStatus"}).inputSchema(Schema.updateReviewStatus)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id, reviewStatus } = parsedInput;

    const response = await _context.reviewService?.updateReviewStatus(reviewStatus, id);
    if (response?.data) {
      revalidatePath('/reviews/list');
    }
    return response;
  });
