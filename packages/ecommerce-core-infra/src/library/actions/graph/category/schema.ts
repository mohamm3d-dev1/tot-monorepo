'server only';

import { GModels } from '../../../../graph';
import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const categoryQueryTypes = z.string() as z.ZodType<GModels.CategoryQueryTypes>;

const searchCategories = z.object({
  skip: z.optional(z.number()).default(0),
  take: z.optional(z.number()).default(12),
  displayInStock: z.optional(z.boolean()).default(true),
  keyword: z.optional(z.string()),
  filter: z.optional(z.string()),
  fuzzy: z.optional(z.boolean()).default(false),
  fuzzyLevel: z.optional(z.number()),
  sort: z.optional(z.string()),
  categoryIds: z.optional(z.array(z.string())),
  type: z.optional(categoryQueryTypes.default('short')),
  level: z.optional(z.number()),
  descriptionType: z.optional(z.nullable(z.string())),
});

const getCategoryBySlug = z.object({
  slug: z.string().min(3),
});

const getCategoryById = z.string();

const getChildCategories = z.object({
  maxLevel: CommonSchemas.numberTransformer.optional().default(1),
  categoryId: z.string(),
  onlyActive:  CommonSchemas.booleanTransformer.optional().default(true),
  productFilter: z.optional(z.string()),
});

export const Schema = {
  searchCategories,
  getCategoryBySlug,
  getCategoryById,
  getChildCategories
};
