'server only';

import { z } from 'zod';
const getQuiz = z.object({
  customerId: z.string({ error: 'Customer Id field is required' }),
  competitionId: z.string({ error: 'Competition Id field is required' }),
  date: z.optional(z.string()),
});

const answerQuiz = z.object({
  customerId: z.string({ error: 'Customer Id field is required' }),
  customerName: z.string({ error: 'Customer Name field is required' }),
  competitionId: z.string({ error: 'Competition Id field is required' }),
  questionId: z.string({ error: 'Question Id field is required' }),
  answerId: z.optional(z.string()),
});
export const Schema = {
  getQuiz,
  answerQuiz,
};
