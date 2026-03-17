import { EvaluateDynamicContentResultType } from '../entities';
import { Result } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IDynamicContentRepository extends IEntityBaseRepository {
  getDynamicContent(
    placeholderName?: string,
    categoryId?: string,
    productId?: string,
  ): Promise<Result<EvaluateDynamicContentResultType>>;
}
