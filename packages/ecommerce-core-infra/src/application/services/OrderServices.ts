import _ from 'lodash';

import { Entities } from '../../domain';

import { IOrderService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO, Models } from '../types';

export class OrderServices extends IOrderService {
  protected setContext() {
    this._context = new this._repos.OrderRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  searchOrders(
    filter: Models.SearchOrderFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IOrderDTO>> | undefined>> {
    return this._context.searchOrders(filter).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'OrderServices.searchOrders',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IOrderDTO>> | undefined>;
      } else {
        let refinedData = { ...result.data };
        const refinedResults = refinedData.results?.map((order: Entities.Order) => {
          const fulfillmentCenterName =
            order.fulfillmentCenterName ??
            (order.items?.find(item => item.fulfillmentCenterName)?.fulfillmentCenterName || 'N/A');
      //FIXME: need to be removed or revamp, can't rely on dp property with name
          const orderSource = order.dynamicProperties?.find(x => x.name === 'orderSource');
          const shippingTo =
            (order.shipments?.at(0)?.deliveryAddress?.firstName ?? '') +
            ' ' +
            (order.shipments?.at(0)?.deliveryAddress?.lastName ?? '');
          return {
            ...order,
            fulfillmentCenterName,
            shippingTo,
            orderSource: orderSource?.values?.at(0)?.valueId ?? 'N/A',
          };
        });

        return { data: { ...refinedData, results: refinedResults } } as unknown as Contracts.Result<
          DTO.ISearchableDTO<Array<DTO.IOrderDTO>> | undefined
        >;
      }
    });
  }
  updateOrder(data: Partial<DTO.IOrderDTO>): Promise<Contracts.Result<boolean>> {
    return this._context.updateOrder(data as Partial<Entities.Order>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'OrderServices.updateOrder',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  deleteOrder(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteOrder(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'OrderServices.deleteOrder',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  recalculateOrder(data: Partial<DTO.IOrderDTO>): Promise<Contracts.Result<DTO.IOrderDTO>> {
    return this._context.recalculateOrder(data as Partial<Entities.Order>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'OrderServices.recalculateOrder',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderDTO>;
      }
    });
  }

  getOrder(id: string): Promise<Contracts.Result<DTO.IOrderDTO>> {
    return this._context.getOrder(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'OrderServices.getOrder',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IOrderDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IOrderDTO>;
      }
    });
  }
}
