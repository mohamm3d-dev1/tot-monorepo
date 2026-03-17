import {Entities} from '../../domain';
import { IRepositories, Models } from '../../domain';
export class ReportsRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IReportsRepository {
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    catalogId?: string,
    cultureName?: string,
    currencyCode?: string,
    userId?: string,
  ) {
    super(context, storeId, catalogId, cultureName, currencyCode, userId);
  }

  getOverviewOrderStatistics = (
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderStatistics>> => {
    return this._context
      .get<Entities.OrderStatistics>({
        segmentPath: `${this.apiEndpoints.dashboard.orderStatistics}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getOverviewOrderStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderStatistics>;
        }
      });
  };

  getERPOrderStatistics = (startDate?: string, endDate?: string): Promise<Models.Result<Entities.OrderStatistics>> => {
    return this._context
      .get<Entities.OrderStatistics>({
        segmentPath: `${this.apiEndpoints.dashboard.erpOrderStatistics}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getERPOrderStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderStatistics>;
        }
      });
  };

  getOrderStatusStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderStatusStatistics>> => {
    return this._context
      .get<Entities.OrderStatusStatistics>({
        segmentPath: `${this.apiEndpoints.dashboard.orderStatusStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getOrderStatusStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderStatusStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderStatusStatistics>;
        }
      });
  };

  getOrderByFulfillmentStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderFulfillmentStatistics>> => {
    return this._context
      .get<Entities.OrderFulfillmentStatistics>({
        segmentPath: `${this.apiEndpoints.dashboard.orderFulfillmentStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getOrderByFulfillmentStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderFulfillmentStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderFulfillmentStatistics>;
        }
      });
  };

  getOrderProductCategoriesStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderProductCategoriesStatistics>> => {
    return this._context
      .get<Entities.OrderProductCategoriesStatistics>({
        segmentPath: `${this.apiEndpoints.dashboard.orderProductCategoriesStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getOrderProductCategoriesStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderProductCategoriesStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderProductCategoriesStatistics>;
        }
      });
  };

  getOrderProductStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderProductStatistics>> => {
    return this._context
      .get<Entities.OrderProductStatistics>({
        segmentPath: `${this.apiEndpoints.dashboard.orderProductStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getOrderProductStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderProductStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderProductStatistics>;
        }
      });
  };

  getOrderMonthlyStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderMonthlyStatistics>> => {
    return this._context
      .get<Entities.OrderMonthlyStatistics>({
        segmentPath: `${this.apiEndpoints.dashboard.monthlyStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getOrderMonthlyStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderMonthlyStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderMonthlyStatistics>;
        }
      });
  };

  getOrderDailyStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderDailyStatistics>> => {
    return this._context
      .get<Entities.OrderDailyStatistics>({
        segmentPath: `${this.apiEndpoints.dashboard.dailyStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getOrderDailyStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderDailyStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderDailyStatistics>;
        }
      });
  };

  getOrderDiscountStatistics = (
    startDate?: string | undefined,
    endDate?: string | undefined,
  ): Promise<Models.Result<Entities.OrderDiscountStatistics>> => {
    return this._context
      .get<Entities.OrderDiscountStatistics>({
        segmentPath: `${this.apiEndpoints.reports.sales.discounts.orderStatistics}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getOrderDiscountStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderDiscountStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderDiscountStatistics>;
        }
      });
  };

  getDiscountByStatusStatistics = (
    startDate?: string | undefined,
    endDate?: string | undefined,
    type?: 'Count' | 'Sales',
  ): Promise<Models.Result<Entities.OrderDiscountByStatus>> => {
    return this._context
      .get<Entities.OrderDiscountByStatus>({
        segmentPath: `${this.apiEndpoints.reports.sales.discounts.orderStatusStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getDiscountByStatusStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderDiscountByStatus>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderDiscountByStatus>;
        }
      });
  };

  getOrderDiscountByFulfillmentStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderFulfillmentStatistics>> => {
    return this._context
      .get<Entities.OrderFulfillmentStatistics>({
        segmentPath: `${this.apiEndpoints.reports.sales.discounts.orderFulfillmentStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.orderFulfillmentStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderDiscountFulfillmentStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderDiscountFulfillmentStatistics>;
        }
      });
  };

  getOrderDiscountBySourceStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string | undefined,
    endDate?: string | undefined,
  ): Promise<Models.Result<Entities.OrderDiscountByStatus>> => {
    return this._context
      .get<Entities.OrderDiscountByStatus>({
        segmentPath: `${this.apiEndpoints.reports.sales.discounts.orderBySource}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getDiscountByStatusStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderDiscountBySource>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderDiscountBySource>;
        }
      });
  };

  getOrderDiscountByPaymentMethodStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string | undefined,
    endDate?: string | undefined,
  ): Promise<Models.Result<Entities.OrderDiscountByStatus>> => {
    return this._context
      .get<Entities.OrderDiscountByStatus>({
        segmentPath: `${this.apiEndpoints.reports.sales.discounts.orderByPaymentMethod}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getDiscountByStatusStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderDiscountByPaymentMethod>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderDiscountByPaymentMethod>;
        }
      });
  };

  getOrderDiscountPerMonthStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderDiscountByPerMonth>> => {
    return this._context
      .get<Entities.OrderDiscountByPerMonth>({
        segmentPath: `${this.apiEndpoints.reports.sales.discounts.monthlyStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getDiscountPerMonthStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderDiscountByPerMonth>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderDiscountByPerMonth>;
        }
      });
  };

  getOrderDiscountPerDayStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderDiscountByPerDay>> => {
    return this._context
      .get<Entities.OrderDiscountByPerDay>({
        segmentPath: `${this.apiEndpoints.reports.sales.discounts.dailyStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getDiscountPerDayStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderDiscountByPerDay>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderDiscountByPerDay>;
        }
      });
  };

  getOrderTaxStatistics = (
    startDate?: string | undefined,
    endDate?: string | undefined,
  ): Promise<Models.Result<Entities.OrderTaxStatistics>> => {
    return this._context
      .get<Entities.OrderTaxStatistics>({
        segmentPath: `${this.apiEndpoints.reports.sales.taxes.orderStatistics}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getOrderTaxStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderTaxStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderTaxStatistics>;
        }
      });
  };

  getTaxByStatusStatistics = (
    startDate?: string | undefined,
    endDate?: string | undefined,
    type?: 'Count' | 'Sales',
  ): Promise<Models.Result<Entities.OrderTaxByStatus>> => {
    return this._context
      .get<Entities.OrderTaxByStatus>({
        segmentPath: `${this.apiEndpoints.reports.sales.taxes.orderStatusStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getDiscountByStatusStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderTaxByStatus>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderTaxByStatus>;
        }
      });
  };

  getOrderTaxByFulfillmentStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderFulfillmentStatistics>> => {
    return this._context
      .get<Entities.OrderFulfillmentStatistics>({
        segmentPath: `${this.apiEndpoints.reports.sales.taxes.orderFulfillmentStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.orderFulfillmentStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderTaxFulfillmentStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderTaxFulfillmentStatistics>;
        }
      });
  };

  getOrderTaxBySourceStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string | undefined,
    endDate?: string | undefined,
  ): Promise<Models.Result<Entities.OrderTaxByStatus>> => {
    return this._context
      .get<Entities.OrderTaxByStatus>({
        segmentPath: `${this.apiEndpoints.reports.sales.taxes.orderBySource}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getDiscountByStatusStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderTaxBySource>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderTaxBySource>;
        }
      });
  };

  getOrderTaxByPaymentMethodStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string | undefined,
    endDate?: string | undefined,
  ): Promise<Models.Result<Entities.OrderTaxByStatus>> => {
    return this._context
      .get<Entities.OrderTaxByStatus>({
        segmentPath: `${this.apiEndpoints.reports.sales.taxes.orderByPaymentMethod}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getTaxByStatusStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderTaxByPaymentMethod>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderTaxByPaymentMethod>;
        }
      });
  };

  getOrderTaxPerMonthStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderTaxByPerMonth>> => {
    return this._context
      .get<Entities.OrderTaxByPerMonth>({
        segmentPath: `${this.apiEndpoints.reports.sales.taxes.monthlyStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getTaxPerMonthStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderTaxByPerMonth>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderTaxByPerMonth>;
        }
      });
  };

  getOrderTaxPerDayStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderTaxByPerDay>> => {
    return this._context
      .get<Entities.OrderTaxByPerDay>({
        segmentPath: `${this.apiEndpoints.reports.sales.taxes.dailyStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getTaxPerDayStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderTaxByPerDay>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderTaxByPerDay>;
        }
      });
  };

  getOrderShipmentStatistics = (
    startDate?: string | undefined,
    endDate?: string | undefined,
  ): Promise<Models.Result<Entities.OrderShipmentStatistics>> => {
    return this._context
      .get<Entities.OrderShipmentStatistics>({
        segmentPath: `${this.apiEndpoints.reports.sales.shipments.orderStatistics}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getOrderShipmentStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderShipmentStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderShipmentStatistics>;
        }
      });
  };

  getShipmentByStatusStatistics = (
    startDate?: string | undefined,
    endDate?: string | undefined,
    type?: 'Count' | 'Sales',
  ): Promise<Models.Result<Entities.OrderShipmentByStatus>> => {
    return this._context
      .get<Entities.OrderShipmentByStatus>({
        segmentPath: `${this.apiEndpoints.reports.sales.shipments.orderStatusStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getShipmentByStatusStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderShipmentByStatus>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderShipmentByStatus>;
        }
      });
  };

  getOrderShipmentByFulfillmentStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderFulfillmentStatistics>> => {
    return this._context
      .get<Entities.OrderFulfillmentStatistics>({
        segmentPath: `${this.apiEndpoints.reports.sales.shipments.orderFulfillmentStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.orderFulfillmentStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderShipmentFulfillmentStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderShipmentFulfillmentStatistics>;
        }
      });
  };

  getOrderShipmentBySourceStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string | undefined,
    endDate?: string | undefined,
  ): Promise<Models.Result<Entities.OrderShipmentByStatus>> => {
    return this._context
      .get<Entities.OrderShipmentByStatus>({
        segmentPath: `${this.apiEndpoints.reports.sales.shipments.orderBySource}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getShipmentByStatusStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderShipmentBySource>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderShipmentBySource>;
        }
      });
  };

  getOrderShipmentByPaymentMethodStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string | undefined,
    endDate?: string | undefined,
  ): Promise<Models.Result<Entities.OrderShipmentByStatus>> => {
    return this._context
      .get<Entities.OrderShipmentByStatus>({
        segmentPath: `${this.apiEndpoints.reports.sales.shipments.orderByPaymentMethod}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getShipmentByStatusStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderShipmentByPaymentMethod>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderShipmentByPaymentMethod>;
        }
      });
  };

  getOrderShipmentPerMonthStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderShipmentByPerMonth>> => {
    return this._context
      .get<Entities.OrderShipmentByPerMonth>({
        segmentPath: `${this.apiEndpoints.reports.sales.shipments.monthlyStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getShipmentPerMonthStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderShipmentByPerMonth>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderShipmentByPerMonth>;
        }
      });
  };

  getOrderShipmentPerDayStatistics = (
    type?: 'Count' | 'Sales',
    startDate?: string,
    endDate?: string,
  ): Promise<Models.Result<Entities.OrderShipmentByPerDay>> => {
    return this._context
      .get<Entities.OrderShipmentByPerDay>({
        segmentPath: `${this.apiEndpoints.reports.sales.shipments.dailyStatistics}${type}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getShipmentPerDayStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.OrderShipmentByPerDay>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.OrderShipmentByPerDay>;
        }
      });
  };

  getTopCustomerStatistics = (
    type?: 'Count' | 'Sales' | undefined,
    startDate?: string | undefined,
    endDate?: string | undefined,
  ): Promise<Models.Result<Entities.CustomerStatistics>> => {
    const endpoint =
      type === 'Count' ? this.apiEndpoints.reports.topCustomerCount : this.apiEndpoints.reports.topCustomerSales;
    return this._context
      .get<Entities.CustomerStatistics>({
        segmentPath: `${endpoint}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getTopCustomerStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CustomerStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.CustomerStatistics>;
        }
      });
  };

  getTopCustomerByStatistics = (
    type?: 'Count' | 'Sales' | undefined,
    startDate?: string | undefined,
    endDate?: string | undefined,
  ): Promise<Models.Result<Entities.CustomerStatistics>> => {
    const endpoint =
      type === 'Count' ? this.apiEndpoints.reports.topCustomerByCount : this.apiEndpoints.reports.topCustomerBySales;

    return this._context
      .get<Entities.CustomerStatistics>({
        segmentPath: `${endpoint}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getTopCustomerByStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CustomerStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.CustomerStatistics>;
        }
      });
  };

  getCustomerStatistics = (
    startDate?: string | undefined,
    endDate?: string | undefined,
  ): Promise<Models.Result<Entities.CustomerStatistics>> => {
    return this._context
      .get<Entities.CustomerStatistics>({
        segmentPath: `${this.apiEndpoints.reports.customerCountStatistics}?start=${startDate}&end=${endDate}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsRepository.getCustomerStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.CustomerStatistics>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.CustomerStatistics>;
        }
      });
  };
}
