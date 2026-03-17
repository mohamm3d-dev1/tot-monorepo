'use server';

import { client } from '../client';
import { Schema } from './schema';

export const getOverviewOrderStatistics = client
  .metadata({module:"Reports", action:"getOverviewOrderStatistics"}).inputSchema(Schema.getOverviewOrderStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate } = parsedInput || {};
    const result = await _context.reportsServices?.getOverviewOrderStatistics(startDate, endDate);
    return result;
  });

export const getERPOrderStatistics = client
  .metadata({module:"Reports", action:"getERPOrderStatistics"}).inputSchema(Schema.getERPOrderStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate } = parsedInput || {};
    const result = await _context.reportsServices?.getERPOrderStatistics(startDate, endDate);
    return result;
  });

export const getOrderStatusStatistics = client
  .metadata({module:"Reports", action:"getOrderStatusStatistics"}).inputSchema(Schema.getOrderStatusStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderStatusStatistics(startDate, endDate, type);
    return result;
  });

export const getOrderByFulfillmentStatistics = client
  .metadata({module:"Reports", action:"getOrderByFulfillmentStatistics"}).inputSchema(Schema.getOrderByFulfillmentStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderByFulfillmentStatistics(startDate, endDate, type);
    return result;
  });

export const getOrderProductCategoriesStatistics = client
  .metadata({module:"Reports", action:"getOrderProductCategoriesStatistics"}).inputSchema(Schema.getOrderProductCategoriesStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderProductCategoriesStatistics(startDate, endDate, type);
    return result;
  });

export const getOrderProductStatistics = client
  .metadata({module:"Reports", action:"getOrderProductStatistics"}).inputSchema(Schema.getOrderProductStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderProductStatistics(startDate, endDate, type);
    return result;
  });

export const getOrderMonthlyStatistics = client
  .metadata({module:"Reports", action:"getOrderMonthlyStatistics"}).inputSchema(Schema.getOrderMonthlyStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderMonthlyStatistics(startDate, endDate, type);
    return result;
  });

export const getOrderDailyStatistics = client
  .metadata({module:"Reports", action:"getOrderDailyStatistics"}).inputSchema(Schema.getOrderDailyStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderDailyStatistics(startDate, endDate, type);
    return result;
  });

export const getIncompleteOrderStatistics = client
  .metadata({module:"Reports", action:"getIncompleteOrderStatistics"}).inputSchema(Schema.getIncompleteOrderStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getIncompleteOrderStatistics(startDate, endDate, type);
    return result;
  });

export const getOrderDiscountStatistics = client
  .metadata({module:"Reports", action:"getOrderDiscountStatistics"}).inputSchema(Schema.getOrderDiscountStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderDiscountStatistics(startDate, endDate);
    return result;
  });

export const getDiscountByStatusStatistics = client
  .metadata({module:"Reports", action:"getDiscountByStatusStatistics"}).inputSchema(Schema.getOrderDiscountByStatus)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getDiscountByStatusStatistics(startDate, endDate, type);
    return result;
  });

export const getOrderDiscountByFulfillmentStatistics = client
  .metadata({module:"Reports", action:"getOrderDiscountByFulfillmentStatistics"}).inputSchema(Schema.getOrderByFulfillmentStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderDiscountByFulfillmentStatistics(startDate, endDate, type);
    return result;
  });

export const getOrderDiscountBySourceStatistics = client
  .metadata({module:"Reports", action:"getOrderDiscountBySourceStatistics"}).inputSchema(Schema.getOrderDiscountBySourceStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderDiscountBySourceStatistics(type, startDate, endDate);
    return result;
  });

export const getOrderDiscountByPaymentMethodStatistics = client
  .metadata({module:"Reports", action:"getOrderDiscountByPaymentMethodStatistics"}).inputSchema(Schema.getOrderDiscountByPaymentMethodStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderDiscountByPaymentMethodStatistics(type, startDate, endDate);
    return result;
  });

export const getOrderDiscountPerMonthStatistics = client
  .metadata({module:"Reports", action:"getOrderDiscountPerMonthStatistics"}).inputSchema(Schema.getOrderDiscountPerMonthStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderDiscountPerMonthStatistics(type, startDate, endDate);
    return result;
  });

export const getOrderDiscountPerDayStatistics = client
  .metadata({module:"Reports", action:"getOrderDiscountPerDayStatistics"}).inputSchema(Schema.getOrderDiscountPerDayStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderDiscountPerDayStatistics(type, startDate, endDate);
    return result;
  });

export const getOrderTaxStatistics = client
  .metadata({module:"Reports", action:"getOrderTaxStatistics"}).inputSchema(Schema.getOrderTaxStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderTaxStatistics(startDate, endDate);
    return result;
  });

export const getTaxByStatusStatistics = client
  .metadata({module:"Reports", action:"getTaxByStatusStatistics"}).inputSchema(Schema.getOrderTaxByStatus)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getTaxByStatusStatistics(startDate, endDate, type);
    return result;
  });

export const getOrderTaxByFulfillmentStatistics = client
  .metadata({module:"Reports", action:"getOrderTaxByFulfillmentStatistics"}).inputSchema(Schema.getOrderByFulfillmentStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderTaxByFulfillmentStatistics(startDate, endDate, type);
    return result;
  });

export const getOrderTaxBySourceStatistics = client
  .metadata({module:"Reports", action:"getOrderTaxBySourceStatistics"}).inputSchema(Schema.getOrderTaxBySourceStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderTaxBySourceStatistics(type, startDate, endDate);
    return result;
  });

export const getOrderTaxByPaymentMethodStatistics = client
  .metadata({module:"Reports", action:"getOrderTaxByPaymentMethodStatistics"}).inputSchema(Schema.getOrderTaxByPaymentMethodStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderTaxByPaymentMethodStatistics(type, startDate, endDate);
    return result;
  });

export const getOrderTaxPerMonthStatistics = client
  .metadata({module:"Reports", action:"getOrderTaxPerMonthStatistics"}).inputSchema(Schema.getOrderTaxPerMonthStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderTaxPerMonthStatistics(type, startDate, endDate);
    return result;
  });

export const getOrderTaxPerDayStatistics = client
  .metadata({module:"Reports", action:"getOrderTaxPerDayStatistics"}).inputSchema(Schema.getOrderTaxPerDayStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderTaxPerDayStatistics(type, startDate, endDate);
    return result;
  });

export const getOrderShipmentStatistics = client
  .metadata({module:"Reports", action:"getOrderShipmentStatistics"}).inputSchema(Schema.getOrderShipmentStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderShipmentStatistics(startDate, endDate);
    return result;
  });

export const getShipmentByStatusStatistics = client
  .metadata({module:"Reports", action:"getShipmentByStatusStatistics"}).inputSchema(Schema.getOrderShipmentByStatus)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getShipmentByStatusStatistics(startDate, endDate, type);
    return result;
  });

export const getOrderShipmentByFulfillmentStatistics = client
  .metadata({module:"Reports", action:"getOrderShipmentByFulfillmentStatistics"}).inputSchema(Schema.getOrderByFulfillmentStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderShipmentByFulfillmentStatistics(startDate, endDate, type);
    return result;
  });

export const getOrderShipmentBySourceStatistics = client
  .metadata({module:"Reports", action:"getOrderShipmentBySourceStatistics"}).inputSchema(Schema.getOrderShipmentBySourceStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderShipmentBySourceStatistics(type, startDate, endDate);
    return result;
  });

export const getOrderShipmentByPaymentMethodStatistics = client
  .metadata({module:"Reports", action:"getOrderShipmentByPaymentMethodStatistics"}).inputSchema(Schema.getOrderShipmentByPaymentMethodStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderShipmentByPaymentMethodStatistics(type, startDate, endDate);
    return result;
  });

export const getOrderShipmentPerMonthStatistics = client
  .metadata({module:"Reports", action:"getOrderShipmentPerMonthStatistics"}).inputSchema(Schema.getOrderShipmentPerMonthStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderShipmentPerMonthStatistics(type, startDate, endDate);
    return result;
  });

export const getOrderShipmentPerDayStatistics = client
  .metadata({module:"Reports", action:"getOrderShipmentPerDayStatistics"}).inputSchema(Schema.getOrderShipmentPerDayStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getOrderShipmentPerDayStatistics(type, startDate, endDate);
    return result;
  });

export const getTopCustomerStatistics = client
  .metadata({module:"Reports", action:"getTopCustomerStatistics"}).inputSchema(Schema.getTopCustomerStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getTopCustomerStatistics(type, startDate, endDate);
    return result;
  });

export const getTopCustomerByStatistics = client
  .metadata({module:"Reports", action:"getTopCustomerByStatistics"}).inputSchema(Schema.getTopCustomerByStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate, type } = parsedInput || {};
    const result = await _context.reportsServices?.getTopCustomerByStatistics(type, startDate, endDate);

    return result;
  });

export const getCustomerStatistics = client
  .metadata({module:"Reports", action:"getCustomerStatistics"}).inputSchema(Schema.getCustomerStatistics)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { endDate, startDate } = parsedInput || {};
    const result = await _context.reportsServices?.getCustomerStatistics(startDate, endDate);
    return result;
  });
