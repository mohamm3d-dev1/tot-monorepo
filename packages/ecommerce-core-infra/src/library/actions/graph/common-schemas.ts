"server only";

import { GModels } from "../../../graph";
import { z } from "zod";

const booleanTransformer = z
  .union([z.boolean(), z.string(), z.number()])
  .transform((val) => {
    if (val.toString().toLowerCase() === "on") return true;
    if (typeof val === "boolean") return val;
    if (typeof val === "string") return val.toLowerCase() === "true";
    if (typeof val === "number") return val === 1;
    return false;
  });
const dateTransformer = z
  .union([z.number().min(1), z.string().min(1), z.date()])
  .transform((val) => {
    const date = new Date(val);
    if (!date || isNaN(date.getTime())) return date;
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  });

const integerTransformer = z.coerce.number().int().min(1);
const numberTransformer = z.coerce.number().min(1);
const stringTransformer = z.coerce.string();
const stringArrayTransformer = z
  .string()
  .min(1)
  .transform((value) => value.split(",").map(String))
  .pipe(z.array(z.string()))
  .or(z.array(z.string()).min(1));

const paginationSchema = z.object({
  skip: z
    .union([z.number(), z.string()])
    .pipe(z.coerce.number())
    .default(0)
    .or(z.number().min(0)),
  take: z
    .union([z.number(), z.string()])
    .pipe(z.coerce.number())
    .default(10)
    .or(z.number().max(100)),
  sort: z.string(),
});

const PaymentMethodCode = ["QnbMethod", "PaymobMethod"] as const;

export const CommonSchemas = {
  booleanTransformer,
  dateTransformer,
  stringArrayTransformer,
  stringTransformer,
  numberTransformer,
  integerTransformer,
  paginationSchema,
  PaymentMethodCode,
};
