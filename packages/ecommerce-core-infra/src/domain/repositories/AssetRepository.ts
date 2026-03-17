import { Asset, AssetFolder, SearchableEntity } from '../entities';
import { IEntityBaseRepository } from './EntityBaseRepository';
import { Result } from '../models';

export interface IAssetRepository extends IEntityBaseRepository {
  uploadFile(fileUrl: string, files: File): Promise<Result<Asset>>;

  searchAssets(folderUrl?: string, keyword?: string): Promise<Result<SearchableEntity<Array<AssetFolder>>>>;

  deleteAsset(url: string): Promise<Result<boolean>>;

  createFolder(data: Partial<AssetFolder>): Promise<Result<AssetFolder>>;

  getFolderDetails(folderUrl: string): Promise<Result<SearchableEntity<Array<Asset>>>>;
}
