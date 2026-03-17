import { IRepositories } from '../../g-domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO } from '../types';

export abstract class IDynamicContentService extends IBaseService<IRepositories.IDynamicContentRepository> {
  abstract getDynamicContent(
    placeholderName?: string,
    categoryId?: string,
    productId?: string,
  ): Promise<Result<DTO.IDynamicContentConnectionDTO>>;
}
