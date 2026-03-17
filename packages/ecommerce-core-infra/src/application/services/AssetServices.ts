import { IAssetService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';

export class AssetServices extends IAssetService {
  protected setContext() {
    this._context = new this._repos.AssetRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }

  uploadFile(folderName: string, files: Array<File>): Promise<Contracts.Result<Array<DTO.IAssetDTO>>> {
    const uploadPromises: Array<Promise<Contracts.Result<DTO.IAssetDTO>>> = files.map(file =>
      this._context.uploadFile(folderName, file),
    );

    return Promise.allSettled(uploadPromises).then(results => {
      const successfulUploads = results
        .filter(result => result.status === 'fulfilled')
        .flatMap(result => (result as PromiseFulfilledResult<Contracts.Result<DTO.IAssetDTO>>).value.data);

      const errors = results
        .filter(result => result.status === 'rejected')
        .flatMap(result => (result as PromiseRejectedResult).reason);

      if (successfulUploads.length === 0) {
        return {
          error: {
            code: 'AssetServices.uploadFile',
            message: 'All files failed to upload',
            trace: errors,
          },
        } as Contracts.Result<Array<DTO.IAssetDTO>>;
      } else {
        return {
          data: successfulUploads,
          error:
            errors.length > 0
              ? {
                  code: 'AssetServices.uploadFile',
                  message: 'Some files failed to upload',
                  trace: errors.map(error => ({ fileName: error.fileName, message: error.message })),
                }
              : undefined,
        } as Contracts.Result<Array<DTO.IAssetDTO>>;
      }
    });
  }

  searchAssets(
    folderUrl?: string | undefined,
    keyword?: string | undefined,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IAssetFolderDTO>>>> {
    return this._context.searchAssets(folderUrl, keyword).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'AssetServices.searchAssets',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IAssetFolderDTO>>>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IAssetFolderDTO>>>;
      }
    });
  }

  deleteAsset(url: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteAsset(url).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'AssetServices.deleteAsset',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  createFolder(data: Partial<DTO.IAssetFolderDTO>): Promise<Contracts.Result<DTO.IAssetFolderDTO>> {
    return this._context.createFolder(data).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'AssetServices.createFolder',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IAssetFolderDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IAssetFolderDTO>;
      }
    });
  }

  getFolderDetails(folderUrl: string): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IAssetFolderDTO>>>> {
    return this._context.getFolderDetails(folderUrl).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'AssetServices.getFolderDetails',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IAssetFolderDTO>>>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IAssetFolderDTO>>>;
      }
    });
  }
}
