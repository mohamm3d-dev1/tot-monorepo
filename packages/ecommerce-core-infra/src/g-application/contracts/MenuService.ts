import { IRepositories } from '../../g-domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO } from '../types';

export abstract class IMenuService extends IBaseService<IRepositories.IMenuRepository> {
  abstract getMenus(keyword?: string): Promise<Result<Array<DTO.IMenuLinkListType>>>;
}
