'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';

const searchCart = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    customerIds: z
      .string()
      .min(1)
      .transform(value => value.split(',').map(String))
      .pipe(z.array(z.string()))
      .or(z.array(z.string()).min(1)),
    keyword: z.string().min(1),
    storeId: z.string().min(1),
    createdEndDate: z.union([z.number().min(1), z.string().min(1), z.date()]).pipe(z.coerce.date()),
    createdStartDate: z.union([z.number().min(1), z.string().min(1), z.date()]).pipe(z.coerce.date()),
    customerId: z.string().min(1),
    status: z.string().min(1),
    currency: z.string().min(1),
    type: z.string().optional(),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

const searchWishlists = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    customerIds: z
      .string()
      .min(1)
      .transform(value => value.split(',').map(String))
      .pipe(z.array(z.string()))
      .or(z.array(z.string()).min(1)),
    keyword: z.string().min(1),
    storeId: z.string().min(1),
    createdEndDate: z.union([z.number().min(1), z.string().min(1), z.date()]).pipe(z.coerce.date()),
    createdStartDate: z.union([z.number().min(1), z.string().min(1), z.date()]).pipe(z.coerce.date()),
    customerId: z.string().min(1),
    status: z.string().min(1),
    currency: z.string().min(1),
  })
  .partial()
  .default({ sort: 'createdDate:desc' });

const getCart = z.object({
  id: z.string().min(1),
});

const getWishlist = z.object({
  id: z.string().min(1),
});

export const Schema = {
  searchCart,
  searchWishlists,
  getCart,
  getWishlist,
};
