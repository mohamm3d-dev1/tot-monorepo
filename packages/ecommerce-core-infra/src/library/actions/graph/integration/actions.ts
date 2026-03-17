"use server";

import { cache } from "react";

import { client } from "../client";
import { Schema } from "./schema";

export const getQuiz = cache(
  client
    .metadata({ module: "Integration", action: "getQuiz" })
    .inputSchema(Schema.getQuiz)
    .action(async ({ parsedInput, ctx: { _context } }) => {
      const { competitionId, customerId, date } = parsedInput;
      return _context.integrationServices?.getQuiz(
        customerId,
        competitionId,
        date
      );
    })
);

export const answerQuiz = cache(
  client
    .metadata({ module: "Integration", action: "answerQuiz" })
    .inputSchema(Schema.answerQuiz)
    .action(async ({ parsedInput, ctx: { _context } }) => {
      const { competitionId, customerId, customerName, questionId, answerId } =
        parsedInput;
      return _context.integrationServices?.answerQuiz(
        customerId,
        customerName,
        competitionId,
        questionId,
        answerId
      );
    })
);
