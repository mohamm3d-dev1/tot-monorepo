import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IReportsService extends IBaseService<IRepositories.IReportsRepository> {
  abstract getOverviewOrderStatistics(startDate?: Date, endDate?: Date): Promise<Result<DTO.IOrderStatisticsDTO>>;
  abstract getERPOrderStatistics(startDate?: Date, endDate?: Date): Promise<Result<DTO.IOrderStatisticsDTO>>;
  abstract getOrderStatusStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Result<DTO.IOrderStatusStatisticsDTO>>;
  abstract getOrderByFulfillmentStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Result<DTO.IOrderFulfillmentStatisticsDTO>>;
  abstract getOrderProductCategoriesStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Result<DTO.IOrderProductCategoriesStatisticsDTO>>;
  abstract getOrderProductStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Result<DTO.IOrderProductCategoriesStatisticsDTO>>;

  abstract getOrderMonthlyStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Result<DTO.IOrderMonthlyStatisticsDTO>>;
  abstract getOrderDailyStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Result<DTO.IOrderDailyStatisticsDTO>>;
  abstract getIncompleteOrderStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Result<DTO.IOrderStatusStatisticsDTO>>;
  abstract getOrderDiscountStatistics(
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderDiscountStatisticsDTO>>;
  abstract getDiscountByStatusStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Result<DTO.IOrderDiscountByStatusDTO>>;
  abstract getOrderDiscountByFulfillmentStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Result<DTO.IOrderDiscountByFulfillmentDTO>>;

  abstract getOrderDiscountBySourceStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderDiscountBySourceDTO>>;

  abstract getOrderDiscountByPaymentMethodStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderDiscountByPaymentMethodDTO>>;

  abstract getOrderDiscountPerMonthStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderDiscountPerMonthDTO>>;

  abstract getOrderDiscountPerDayStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderDiscountPerDayDTO>>;

  abstract getOrderTaxStatistics(startDate?: Date, endDate?: Date): Promise<Result<DTO.IOrderTaxStatisticsDTO>>;
  abstract getTaxByStatusStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Result<DTO.IOrderTaxByStatusDTO>>;
  abstract getOrderTaxByFulfillmentStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Result<DTO.IOrderTaxByFulfillmentDTO>>;

  abstract getOrderTaxBySourceStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderTaxBySourceDTO>>;

  abstract getOrderTaxByPaymentMethodStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderTaxByPaymentMethodDTO>>;

  abstract getOrderTaxPerMonthStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderTaxPerMonthDTO>>;

  abstract getOrderTaxPerDayStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderTaxPerDayDTO>>;

  abstract getOrderShipmentStatistics(
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderShipmentStatisticsDTO>>;
  abstract getShipmentByStatusStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Result<DTO.IOrderShipmentByStatusDTO>>;
  abstract getOrderShipmentByFulfillmentStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Result<DTO.IOrderShipmentByFulfillmentDTO>>;

  abstract getOrderShipmentBySourceStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderShipmentBySourceDTO>>;

  abstract getOrderShipmentByPaymentMethodStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderShipmentByPaymentMethodDTO>>;

  abstract getOrderShipmentPerMonthStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderShipmentPerMonthDTO>>;

  abstract getOrderShipmentPerDayStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.IOrderShipmentPerDayDTO>>;

  abstract getTopCustomerStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.ICustomerStatisticsDTO>>;

  abstract getTopCustomerByStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Result<DTO.ICustomerStatisticsDTO>>;

  abstract getCustomerStatistics(startDate?: Date, endDate?: Date): Promise<Result<DTO.ICustomerStatisticsDTO>>;
}
