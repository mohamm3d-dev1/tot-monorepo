'server only';

import { z } from 'zod';

const getOverviewOrderStatistics = z
  .void()
  .or(z.object({ startDate: z.optional(z.date()), endDate: z.optional(z.date()) }));

const getERPOrderStatistics = z.void().or(z.object({ startDate: z.optional(z.date()), endDate: z.optional(z.date()) }));

const getOrderStatusStatistics = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
  }),
);

const getOrderByFulfillmentStatistics = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
  }),
);

const getOrderProductCategoriesStatistics = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
  }),
);

const getOrderProductStatistics = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
  }),
);

const getOrderMonthlyStatistics = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
  }),
);

const getOrderDailyStatistics = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
  }),
);
const getIncompleteOrderStatistics = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
  }),
);
const getOrderDiscountStatistics = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderDiscountByStatus = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
  }),
);

const getOrderDiscountByFulfillmentStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderDiscountBySourceStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderDiscountByPaymentMethodStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderDiscountPerMonthStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderDiscountPerDayStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderTaxStatistics = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderTaxByStatus = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
  }),
);

const getOrderTaxByFulfillmentStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderTaxBySourceStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderTaxByPaymentMethodStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderTaxPerMonthStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderTaxPerDayStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderShipmentStatistics = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderShipmentByStatus = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
  }),
);

const getOrderShipmentByFulfillmentStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderShipmentBySourceStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderShipmentByPaymentMethodStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderShipmentPerMonthStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getOrderShipmentPerDayStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getTopCustomerStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getTopCustomerByStatistics = z.void().or(
  z.object({
    type: z.optional(z.enum(['Count', 'Sales']).default('Sales')),
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

const getCustomerStatistics = z.void().or(
  z.object({
    startDate: z.optional(z.date()),
    endDate: z.optional(z.date()),
  }),
);

export const Schema = {
  getOverviewOrderStatistics,
  getERPOrderStatistics,
  getOrderStatusStatistics,
  getOrderByFulfillmentStatistics,
  getOrderProductCategoriesStatistics,
  getOrderProductStatistics,
  getOrderMonthlyStatistics,
  getOrderDailyStatistics,
  getIncompleteOrderStatistics,
  getOrderDiscountStatistics,
  getOrderDiscountByStatus,
  getOrderDiscountByFulfillmentStatistics,
  getOrderDiscountBySourceStatistics,
  getOrderDiscountByPaymentMethodStatistics,
  getOrderDiscountPerMonthStatistics,
  getOrderDiscountPerDayStatistics,
  getOrderTaxStatistics,
  getOrderTaxByStatus,
  getOrderTaxByFulfillmentStatistics,
  getOrderTaxBySourceStatistics,
  getOrderTaxByPaymentMethodStatistics,
  getOrderTaxPerMonthStatistics,
  getOrderTaxPerDayStatistics,
  getOrderShipmentStatistics,
  getOrderShipmentByStatus,
  getOrderShipmentByFulfillmentStatistics,
  getOrderShipmentBySourceStatistics,
  getOrderShipmentByPaymentMethodStatistics,
  getOrderShipmentPerMonthStatistics,
  getOrderShipmentPerDayStatistics,
  getTopCustomerStatistics,
  getTopCustomerByStatistics,
  getCustomerStatistics,
};
