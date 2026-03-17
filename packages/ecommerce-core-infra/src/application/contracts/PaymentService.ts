import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO } from '../types';
import { SearchNativePaymentFilterInputs } from '../models';

export abstract class IPaymentService extends IBaseService<IRepositories.IPaymentRepository> {
  abstract getPaymentMethods(): Promise<Result<Array<DTO.IPaymentMethodDTO>>>;
  abstract searchNativePaymentMethods(
    filter: SearchNativePaymentFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IPaymentMethodDTO>>>>;
  abstract createNativePaymentMethods(data: Partial<DTO.IPaymentMethodDTO>): Promise<Result<boolean>>;
  abstract updateNativePaymentMethods(data: Partial<DTO.IPaymentMethodDTO>): Promise<Result<boolean>>;
  abstract deleteNativePaymentMethods(id: string): Promise<Result<boolean>>;
}
