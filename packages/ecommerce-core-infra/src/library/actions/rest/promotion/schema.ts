'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchPromotion = CommonSchemas.paginationSchema
  .extend({
    keyword: z.string().min(1),
    searchPhrase: z.string().min(1),
    languageCode: z.string().min(1),
    onlyActive: CommonSchemas.booleanTransformer,
    store: z.string().min(1),
    storeIds: CommonSchemas.stringArrayTransformer,
    responseGroup: z.string().min(1),
    objectType: z.string().min(1),
    objectTypes: CommonSchemas.stringArrayTransformer,
    objectIds: CommonSchemas.stringArrayTransformer,
  })
  .partial()
  .default({ sort: 'createdDate:desc', responseGroup: 'none' });

const promotionDTOSchema = z.object({
  isAllowCombiningWithSelf: CommonSchemas.booleanTransformer.optional(),
  dynamicExpression: CommonSchemas.conditionTreeSchema.optional(),
  store: z.string().optional().nullable(),
  storeIds: z.array(z.string()).optional().nullable(),
  name: z.string(),
  type: z.string().optional(),
  isActive: CommonSchemas.booleanTransformer.optional(),
  priority: z.number().optional(),
  isExclusive: CommonSchemas.booleanTransformer.optional(),
  hasCoupons: CommonSchemas.booleanTransformer.optional(),
  description: z.string().optional().nullable(),
  maxUsageCount: z.number().optional(),
  maxUsageOnOrder: z.number().optional(),
  maxPersonalUsageCount: z.number().optional(),
  startDate: CommonSchemas.dateTransformer.optional().nullable(),
  endDate: CommonSchemas.dateTransformer.optional().nullable(),
  id: z.string().optional().nullable(),
});

const getPromotionSchema = z.string();

const searchPromotionsCoupons = CommonSchemas.paginationSchema
  .extend({
    keyword: z.string().min(1),
    searchPhrase: z.string().min(1),
    languageCode: z.string().min(1),
    code: z.string().min(1),
    codes: CommonSchemas.stringArrayTransformer,
    promotionId: z.string().min(1),
    responseGroup: z.string().min(1),
    objectType: z.string().min(1),
    objectTypes: CommonSchemas.stringArrayTransformer,
    objectIds: CommonSchemas.stringArrayTransformer,
  })
  .partial()
  .default({ sort: 'createdDate:desc', responseGroup: 'none' });

const promotionsCouponDTOSchema = z.object({
  maxUsesNumber: z.number().optional().default(0),
  maxUsesPerUser: z.number().optional().default(0),
  expirationDate: CommonSchemas.dateTransformer.optional(),
  code: z.string().min(3),
  promotionId: z.string().min(10),
  memberId: z.string().optional(),
});

const getPromotionsCouponDTOSchema = z.string();

const removePromotionsCouponDTOSchema = z.string();

export const Schema = {
  searchPromotion,
  promotionDTOSchema,
  getPromotionSchema,
  searchPromotionsCoupons,
  promotionsCouponDTOSchema,
  getPromotionsCouponDTOSchema,
  removePromotionsCouponDTOSchema,
};
