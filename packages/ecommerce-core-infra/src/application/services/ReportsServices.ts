import { IReportsService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';

export class ReportsServices extends IReportsService {
  protected setContext() {
    this._context = new this._repos.ReportsRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  getOverviewOrderStatistics(startDate?: Date, endDate?: Date): Promise<Contracts.Result<DTO.IOrderStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    return this._context.getOverviewOrderStatistics(formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOverviewOrderStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderStatisticsDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderStatisticsDTO>;
      }
    });
  }

  getERPOrderStatistics(startDate?: Date, endDate?: Date): Promise<Contracts.Result<DTO.IOrderStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    return this._context.getERPOrderStatistics(formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getERPOrderStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderStatisticsDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderStatisticsDTO>;
      }
    });
  }

  getOrderStatusStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Contracts.Result<DTO.IOrderStatusStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context.getOrderStatusStatistics(dataType, formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOrderStatusStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderStatusStatisticsDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderStatusStatisticsDTO>;
      }
    });
  }

  getOrderByFulfillmentStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Contracts.Result<DTO.IOrderFulfillmentStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderByFulfillmentStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderByFulfillmentStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderFulfillmentStatisticsDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderFulfillmentStatisticsDTO>;
        }
      });
  }

  getOrderProductCategoriesStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Contracts.Result<DTO.IOrderProductCategoriesStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderProductCategoriesStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderProductCategoriesStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderProductCategoriesStatisticsDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderProductCategoriesStatisticsDTO>;
        }
      });
  }
  getOrderProductStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Contracts.Result<DTO.IOrderProductStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context.getOrderProductStatistics(dataType, formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOrderProductStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderProductStatisticsDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderProductStatisticsDTO>;
      }
    });
  }

  getOrderMonthlyStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Contracts.Result<DTO.IOrderMonthlyStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context.getOrderMonthlyStatistics(dataType, formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOrderMonthlyStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderMonthlyStatisticsDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderMonthlyStatisticsDTO>;
      }
    });
  }

  getOrderDailyStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Contracts.Result<DTO.IOrderDailyStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context.getOrderDailyStatistics(dataType, formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOrderDailyStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderDailyStatisticsDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderDailyStatisticsDTO>;
      }
    });
  }

  getIncompleteOrderStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Contracts.Result<DTO.IOrderStatusStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context.getOrderStatusStatistics(dataType, formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getIncompleteOrderStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderStatusStatisticsDTO>;
      } else {
        const filteredData: DTO.IOrderStatusStatisticsDTO = {
          name: result.data.name,
          results: result.data.results.filter(order => order.y >= 0 && order.x != 'Completed'),
        };
        return { data: filteredData } as Contracts.Result<DTO.IOrderStatusStatisticsDTO>;
      }
    });
  }
  getOrderDiscountStatistics(
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderDiscountStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    return this._context.getOrderDiscountStatistics(formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOrderDailyStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderDiscountStatisticsDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderDiscountStatisticsDTO>;
      }
    });
  }
  getDiscountByStatusStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Contracts.Result<DTO.IOrderDiscountByStatusDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context.getDiscountByStatusStatistics(formattedStartDate, formattedEndDate, dataType).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOrderDiscountByStatusStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderDiscountByStatusDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderDiscountByStatusDTO>;
      }
    });
  }
  getOrderDiscountByFulfillmentStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Contracts.Result<DTO.IOrderDiscountByFulfillmentDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderDiscountByFulfillmentStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderByFulfillmentStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderDiscountByFulfillmentDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderDiscountByFulfillmentDTO>;
        }
      });
  }

  getOrderDiscountBySourceStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderDiscountBySourceDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderDiscountBySourceStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderDiscountByStatusStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderDiscountBySourceDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderDiscountBySourceDTO>;
        }
      });
  }
  getOrderDiscountByPaymentMethodStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderDiscountByPaymentMethodDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderDiscountByPaymentMethodStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderDiscountByPaymentMethodStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderDiscountByPaymentMethodDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderDiscountByPaymentMethodDTO>;
        }
      });
  }

  getOrderDiscountPerMonthStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderDiscountPerMonthDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderDiscountPerMonthStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderDiscountPerMonthStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderDiscountPerMonthDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderDiscountPerMonthDTO>;
        }
      });
  }

  getOrderDiscountPerDayStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderDiscountPerDayDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderDiscountPerDayStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderDiscountPerDayStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderDiscountPerDayDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderDiscountPerDayDTO>;
        }
      });
  }

  getOrderTaxStatistics(startDate?: Date, endDate?: Date): Promise<Contracts.Result<DTO.IOrderTaxStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    return this._context.getOrderTaxStatistics(formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOrderDailyStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderTaxStatisticsDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderTaxStatisticsDTO>;
      }
    });
  }
  getTaxByStatusStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Contracts.Result<DTO.IOrderTaxByStatusDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context.getTaxByStatusStatistics(formattedStartDate, formattedEndDate, dataType).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOrderTaxByStatusStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderTaxByStatusDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderTaxByStatusDTO>;
      }
    });
  }
  getOrderTaxByFulfillmentStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Contracts.Result<DTO.IOrderTaxByFulfillmentDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderTaxByFulfillmentStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderByFulfillmentStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderTaxByFulfillmentDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderTaxByFulfillmentDTO>;
        }
      });
  }

  getOrderTaxBySourceStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderTaxBySourceDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context.getOrderTaxBySourceStatistics(dataType, formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOrderTaxByStatusStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderTaxBySourceDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderTaxBySourceDTO>;
      }
    });
  }
  getOrderTaxByPaymentMethodStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderTaxByPaymentMethodDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderTaxByPaymentMethodStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderTaxByPaymentMethodStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderTaxByPaymentMethodDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderTaxByPaymentMethodDTO>;
        }
      });
  }

  getOrderTaxPerMonthStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderTaxPerMonthDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context.getOrderTaxPerMonthStatistics(dataType, formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOrderTaxPerMonthStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderTaxPerMonthDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderTaxPerMonthDTO>;
      }
    });
  }

  getOrderTaxPerDayStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderTaxPerDayDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context.getOrderTaxPerDayStatistics(dataType, formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOrderTaxPerDayStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderTaxPerDayDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderTaxPerDayDTO>;
      }
    });
  }

  getOrderShipmentStatistics(
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderShipmentStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    return this._context.getOrderShipmentStatistics(formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOrderDailyStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderShipmentStatisticsDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderShipmentStatisticsDTO>;
      }
    });
  }
  getShipmentByStatusStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Contracts.Result<DTO.IOrderShipmentByStatusDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context.getShipmentByStatusStatistics(formattedStartDate, formattedEndDate, dataType).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getOrderShipmentByStatusStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderShipmentByStatusDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderShipmentByStatusDTO>;
      }
    });
  }
  getOrderShipmentByFulfillmentStatistics(
    startDate?: Date,
    endDate?: Date,
    type?: 'Count' | 'Sales',
  ): Promise<Contracts.Result<DTO.IOrderShipmentByFulfillmentDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderShipmentByFulfillmentStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderByFulfillmentStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderShipmentByFulfillmentDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderShipmentByFulfillmentDTO>;
        }
      });
  }

  getOrderShipmentBySourceStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderShipmentBySourceDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderShipmentBySourceStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderShipmentByStatusStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderShipmentBySourceDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderShipmentBySourceDTO>;
        }
      });
  }
  getOrderShipmentByPaymentMethodStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderShipmentByPaymentMethodDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderShipmentByPaymentMethodStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderShipmentByPaymentMethodStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderShipmentByPaymentMethodDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderShipmentByPaymentMethodDTO>;
        }
      });
  }

  getOrderShipmentPerMonthStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderShipmentPerMonthDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderShipmentPerMonthStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderShipmentPerMonthStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderShipmentPerMonthDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderShipmentPerMonthDTO>;
        }
      });
  }

  getOrderShipmentPerDayStatistics(
    type?: 'Count' | 'Sales',
    startDate?: Date,
    endDate?: Date,
  ): Promise<Contracts.Result<DTO.IOrderShipmentPerDayDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context
      .getOrderShipmentPerDayStatistics(dataType, formattedStartDate, formattedEndDate)
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'ReportsServices.getOrderShipmentPerDayStatistics',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<DTO.IOrderShipmentPerDayDTO>;
        } else {
          return { data: result.data } as Contracts.Result<DTO.IOrderShipmentPerDayDTO>;
        }
      });
  }

  getTopCustomerStatistics(
    type?: 'Count' | 'Sales' | undefined,
    startDate?: Date | undefined,
    endDate?: Date | undefined,
  ): Promise<Contracts.Result<DTO.ICustomerStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context.getTopCustomerStatistics(dataType, formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getTopCustomerStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICustomerStatisticsDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICustomerStatisticsDTO>;
      }
    });
  }

  getTopCustomerByStatistics(
    type?: 'Count' | 'Sales' | undefined,
    startDate?: Date | undefined,
    endDate?: Date | undefined,
  ): Promise<Contracts.Result<DTO.ICustomerStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    const dataType = type ? type : 'Sales';
    return this._context.getTopCustomerByStatistics(dataType, formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getTopCustomerByStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICustomerStatisticsDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICustomerStatisticsDTO>;
      }
    });
  }

  getCustomerStatistics(
    startDate?: Date | undefined,
    endDate?: Date | undefined,
  ): Promise<Contracts.Result<DTO.ICustomerStatisticsDTO>> {
    const formattedStartDate = startDate ? startDate?.toLocaleDateString() : '';
    const formattedEndDate = endDate ? endDate?.toLocaleDateString() : '';
    return this._context.getCustomerStatistics(formattedStartDate, formattedEndDate).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'ReportsServices.getCustomerStatistics',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ICustomerStatisticsDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ICustomerStatisticsDTO>;
      }
    });
  }
}
