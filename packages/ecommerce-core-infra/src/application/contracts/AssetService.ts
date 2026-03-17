import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO } from '../types';
import { ISearchableDTO } from '../DTO';

export abstract class IAssetService extends IBaseService<IRepositories.IAssetRepository> {
  abstract uploadFile(folderUrl: string, files: Array<File>): Promise<Result<Array<DTO.IAssetDTO>>>;

  abstract searchAssets(
    folderUrl?: string,
    keyword?: string,
  ): Promise<Result<ISearchableDTO<Array<DTO.IAssetFolderDTO>>>>;

  abstract deleteAsset(url: string): Promise<Result<boolean>>;

  abstract createFolder(data: Partial<DTO.IAssetFolderDTO>): Promise<Result<DTO.IAssetFolderDTO>>;

  abstract getFolderDetails(folderUrl: string): Promise<Result<ISearchableDTO<Array<DTO.IAssetFolderDTO>>>>;
}
