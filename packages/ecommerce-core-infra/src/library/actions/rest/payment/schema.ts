'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchNativePayment = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    isEnabled: CommonSchemas.booleanTransformer.optional(),
    ObjectType: z.string().optional(),
    Codes: z.array(z.string()).optional(),
    ObjectIds: z.array(z.string()).optional(),
    searchPhrase: z.string().optional(),
    keyword: z.string().optional(),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });
const createNativePayment = z.object({
  paymentMethodGroupType: z.string().optional(),
  paymentMethodType: z.string().optional(),
  shA5Hash: z.string().optional(),
  code: z.string().optional(),
  name: z.string().optional(),
  logoUrl: z.string().optional(),
  isActive: z.boolean().optional(),
  isEnabled: z.boolean().optional(),
  priority: z.number().optional(),
  isAvailableForPartial: z.boolean().optional(),
  allowDeferredPayment: z.boolean().optional(),
  currency: z.string().optional(),
  price: z.number().optional(),
  priceWithTax: z.number().optional(),
  total: z.number().optional(),
  totalWithTax: z.number().optional(),
  discountAmount: z.number().optional(),
  discountAmountWithTax: z.number().optional(),
  storeId: z.string().optional(),
  description: z.string().optional(),
  typeName: z.string().optional(),
  taxType: z.string().optional(),
  taxTotal: z.number().optional(),
  taxPercentRate: z.number().optional(),
  taxDetails: z.string().optional(),
});

const updateNativePayment = z.object({
  paymentMethodGroupType: z.string().optional(),
  paymentMethodType: z.string().optional(),
  shA5Hash: z.string().optional(),
  code: z.string().optional(),
  name: z.string().optional(),
  logoUrl: z.string().optional(),
  isActive: z.boolean().optional(),
  priority: z.number().optional(),
  isEnabled: z.boolean().optional(),
  isAvailableForPartial: z.boolean().optional(),
  allowDeferredPayment: z.boolean().optional(),
  currency: z.string().optional(),
  price: z.number().optional(),
  priceWithTax: z.number().optional(),
  total: z.number().optional(),
  totalWithTax: z.number().optional(),
  discountAmount: z.number().optional(),
  discountAmountWithTax: z.number().optional(),
  storeId: z.string().optional(),
  description: z.string().optional(),
  typeName: z.string().optional(),
  taxType: z.string().optional(),
  taxTotal: z.number().optional(),
  taxPercentRate: z.number().optional(),
  taxDetails: z.string().optional(),
  id: z.string(),
});
const deleteNativePayment = z.object({
  id: z.string(),
});
export const Schema = {
  createNativePayment,
  updateNativePayment,
  deleteNativePayment,
  searchNativePayment,
};
