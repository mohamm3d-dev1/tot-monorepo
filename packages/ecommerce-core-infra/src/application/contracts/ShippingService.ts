import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO } from '../types';

export abstract class IShippingService extends IBaseService<IRepositories.IShippingRepository> {
  abstract getShippingMethods(): Promise<Result<Array<DTO.IShippingMethodDTO>>>;
}
