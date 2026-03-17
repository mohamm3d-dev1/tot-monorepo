"server only";

import { z } from "zod";
import { CommonSchemas } from "../common-schemas";

const loadConfiguration = z.object({
  methodName: z.enum(CommonSchemas.PaymentMethodCode),
  params: z.any(),
});
const confirmPayment = z.object({
  methodName: z.enum(CommonSchemas.PaymentMethodCode),
  params: z.any(),
});
const isPaymentMethodHasGateway = z.object({
  methodName: z.string({ error: "Method Name field is required" }),
});

export const Schema = {
  loadConfiguration,
  confirmPayment,
  isPaymentMethodHasGateway,
};
