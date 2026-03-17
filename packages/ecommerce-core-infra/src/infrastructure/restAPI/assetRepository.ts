import { IRepositories, Models, Entities, Common } from '../../domain';
export class AssetRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IAssetRepository {
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    catalogId?: string,
    cultureName?: string,
    currencyCode?: string,
    userId?: string,
  ) {
    super(context, storeId, catalogId, cultureName, currencyCode, userId);
  }

  uploadFile = (folderUrl: string, files: File): Promise<Models.Result<Entities.Asset>> => {
    const payload = new FormData();
    payload.append('file', files);

    return this._context
      .post<Entities.Asset>({
        segmentPath: this.apiEndpoints.asset.uploadFile.replace(':folderUrl', folderUrl),
        data: payload,
        config: {
          headers: {
            'Content-Type': 'multipart/form-data',
          },
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'AssetRepository.uploadFile',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Asset>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Asset>;
        }
      });
  };

  searchAssets = (
    folderUrl?: string | undefined,
    keyword?: string | undefined,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.AssetFolder>>>> => {
    return this._context
      .get<Entities.SearchableEntity<Array<Entities.AssetFolder>>>({
        segmentPath: `${this.apiEndpoints.asset.search}${Common.generateQueryString({ folderUrl: folderUrl, keyword: keyword })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'AssetRepository.searchAssets',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.AssetFolder>>>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.AssetFolder>>>;
        }
      });
  };

  deleteAsset = (url: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.asset.delete}${Common.generateQueryString({ urls: url })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'AssetRepository.deleteAsset',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  createFolder = (data: Partial<Entities.AssetFolder>): Promise<Models.Result<Entities.AssetFolder>> => {
    return this._context
      .post<Entities.AssetFolder>({
        segmentPath: this.apiEndpoints.asset.createFolder,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'AssetRepository.createFolder',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.AssetFolder>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.AssetFolder>;
        }
      });
  };

  getFolderDetails = (
    folderUrl: string,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.AssetFolder>>>> => {
    return this._context
      .get<Entities.SearchableEntity<Array<Entities.AssetFolder>>>({
        segmentPath: `${this.apiEndpoints.asset.folderDetails}${Common.generateQueryString({ folderUrl: folderUrl })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'AssetRepository.getFolderDetails',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.AssetFolder>>>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.AssetFolder>>>;
        }
      });
  };
}
