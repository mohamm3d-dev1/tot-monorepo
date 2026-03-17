import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IOrderService extends IBaseService<IRepositories.IOrderRepository> {
  abstract searchOrders(
    filter: Models.SearchOrderFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IOrderDTO>> | undefined>>;

  abstract updateOrder(data: Partial<DTO.IOrderDTO>): Promise<Result<Boolean>>;

  abstract deleteOrder(id: string): Promise<Result<boolean>>;

  abstract recalculateOrder(data: Partial<DTO.IOrderDTO>): Promise<Result<DTO.IOrderDTO>>;

  abstract getOrder(id: string): Promise<Result<DTO.IOrderDTO>>;
}
