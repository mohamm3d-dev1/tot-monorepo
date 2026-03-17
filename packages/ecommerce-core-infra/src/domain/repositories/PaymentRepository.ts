import { PaymentMethod, SearchableEntity } from '../entities';
import { Result, SearchNativePaymentFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IPaymentRepository extends IEntityBaseRepository {
  getPaymentMethods: () => Promise<Result<Array<PaymentMethod>>>;
  searchNativePaymentMethods: (
    filter: SearchNativePaymentFilterInputs,
  ) => Promise<Result<SearchableEntity<Array<PaymentMethod>>>>;
  createNativePaymentMethods: (data: Partial<PaymentMethod>) => Promise<Result<boolean>>;
  updateNativePaymentMethods: (data: Partial<PaymentMethod>) => Promise<Result<boolean>>;
  deleteNativePaymentMethods: (id: string) => Promise<Result<boolean>>;
}
