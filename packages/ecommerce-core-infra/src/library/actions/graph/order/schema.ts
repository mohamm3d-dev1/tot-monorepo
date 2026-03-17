'server only';

import { z } from 'zod';

const getInvoice = z.object({
  number: z.optional(z.string()),
  id: z.optional(z.string()),
});

const updateOrderSource = z.object({
  orderId: z.string({ error: 'Order Id field is required' }),
});
const updateOrderDynamicProperties = z.object({
  orderId: z.string({ error: 'Order Id field is required' }),
  name: z.string({ error: 'Name field is required' }),
  value: z.string({ error: 'Value field is required' }),
});

const updateOrderStatus = z.object({
  orderId: z.string({ error: 'Order Id field is required' }),
  status: z.string({ error: 'Status field is required' }),
});

export const Schema = { getInvoice, updateOrderSource, updateOrderStatus,updateOrderDynamicProperties };
