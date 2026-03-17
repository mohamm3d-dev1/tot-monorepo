import {
  OrderStatistics,
  OrderStatusStatistics,
  OrderFulfillmentStatistics,
  OrderProductCategoriesStatistics,
  OrderProductStatistics,
  OrderMonthlyStatistics,
  OrderDailyStatistics,
  OrderDiscountStatistics,
  OrderDiscountByPerMonth,
  OrderDiscountBySource,
  OrderDiscountByStatus,
  OrderDiscountByPerDay,
  OrderTaxStatistics,
  OrderTaxByStatus,
  OrderTaxBySource,
  OrderTaxByPerMonth,
  OrderTaxByPerDay,
  OrderShipmentByStatus,
  OrderShipmentStatistics,
  OrderShipmentBySource,
  OrderShipmentByPerMonth,
  OrderShipmentByPerDay,
  CustomerStatistics,
} from '../entities';
import { Result } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IReportsRepository extends IEntityBaseRepository {
  getOverviewOrderStatistics: (startDate?: string, endDate?: string) => Promise<Result<OrderStatistics>>;
  getERPOrderStatistics: (startDate?: string, endDate?: string) => Promise<Result<OrderStatistics>>;
  getOrderStatusStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderStatusStatistics>>;
  getOrderByFulfillmentStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderFulfillmentStatistics>>;
  getOrderProductCategoriesStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderProductCategoriesStatistics>>;
  getOrderProductStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderProductStatistics>>;
  getOrderMonthlyStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderMonthlyStatistics>>;
  getOrderDailyStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderDailyStatistics>>;

  getOrderDiscountStatistics: (startDate?: string, endDate?: string) => Promise<Result<OrderDiscountStatistics>>;

  getDiscountByStatusStatistics: (
    startDate?: string,
    endDate?: string,
    type?: 'Count' | 'Sales',
  ) => Promise<Result<OrderDiscountByStatus>>;

  getOrderDiscountByFulfillmentStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderFulfillmentStatistics>>;

  getOrderDiscountBySourceStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderDiscountBySource>>;

  getOrderDiscountByPaymentMethodStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderDiscountBySource>>;

  getOrderDiscountPerMonthStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderDiscountByPerMonth>>;

  getOrderDiscountPerDayStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderDiscountByPerDay>>;

  getOrderTaxStatistics: (startDate?: string, endDate?: string) => Promise<Result<OrderTaxStatistics>>;

  getTaxByStatusStatistics: (
    startDate?: string,
    endDate?: string,
    type?: 'Count' | 'Sales',
  ) => Promise<Result<OrderTaxByStatus>>;

  getOrderTaxByFulfillmentStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderFulfillmentStatistics>>;

  getOrderTaxBySourceStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderTaxBySource>>;

  getOrderTaxByPaymentMethodStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderTaxBySource>>;

  getOrderTaxPerMonthStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderTaxByPerMonth>>;

  getOrderTaxPerDayStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderTaxByPerDay>>;

  getOrderShipmentStatistics: (startDate?: string, endDate?: string) => Promise<Result<OrderShipmentStatistics>>;

  getShipmentByStatusStatistics: (
    startDate?: string,
    endDate?: string,
    type?: 'Count' | 'Sales',
  ) => Promise<Result<OrderShipmentByStatus>>;

  getOrderShipmentByFulfillmentStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderFulfillmentStatistics>>;

  getOrderShipmentBySourceStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderShipmentBySource>>;

  getOrderShipmentByPaymentMethodStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderShipmentBySource>>;

  getOrderShipmentPerMonthStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderShipmentByPerMonth>>;

  getOrderShipmentPerDayStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<OrderShipmentByPerDay>>;

  getTopCustomerStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<CustomerStatistics>>;

  getTopCustomerByStatistics: (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ) => Promise<Result<CustomerStatistics>>;

  getCustomerStatistics: (startDate?: string, endDate?: string) => Promise<Result<CustomerStatistics>>;
}
