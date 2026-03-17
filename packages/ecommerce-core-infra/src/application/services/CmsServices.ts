import { ICmsService } from "../contracts";
import { Utils } from "../common";
import { Contracts, DTO, Models } from "../types";
import {
  SearchContentItemsInputs,
  SearchContentPublicationInputs,
} from "../models";
import {
  IContentItemDTO,
  IContentPlaceDTO,
  IContentPublicationDTO,
  ISearchableDTO,
} from "../DTO";

export class CmsServices extends ICmsService {
  protected setContext() {
    this._context = new this._repos.CmsRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id
    );
  }

  getMenu(
    id: string,
    storeId?: string
  ): Promise<Contracts.Result<DTO.IMenuDTO | undefined>> {
    return this._context.getMenu(id, storeId).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.getMenu",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IMenuDTO | undefined>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<DTO.IMenuDTO | undefined>;
      }
    });
  }

  searchMenus(
    storeId?: string
  ): Promise<Contracts.Result<Array<DTO.IMenuDTO>>> {
    return this._context.searchMenus(storeId).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.searchMenus",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<Array<DTO.IMenuDTO>>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<Array<DTO.IMenuDTO>>;
      }
    });
  }

  addMenu(
    data: Partial<DTO.IMenuDTO>,
    storeId?: string
  ): Promise<Contracts.Result<DTO.IMenuDTO | undefined>> {
    return this._context.addMenu(data, storeId).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.addMenu",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IMenuDTO | undefined>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<DTO.IMenuDTO | undefined>;
      }
    });
  }

  updateMenu(
    data: Partial<DTO.IMenuDTO>,
    storeId?: string
  ): Promise<Contracts.Result<DTO.IMenuDTO | undefined>> {
    return this._context.updateMenu(data, storeId).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.updateMenu",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IMenuDTO | undefined>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<DTO.IMenuDTO | undefined>;
      }
    });
  }

  deleteMenu(id: string, storeId?: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteMenu(id, storeId).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.deleteMenu",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<boolean>;
      }
    });
  }

  checkMenuName(
    name: string,
    storeId?: string
  ): Promise<Contracts.Result<boolean>> {
    return this._context.checkMenuName(name, storeId).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.checkMenuName",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<boolean>;
      }
    });
  }

  searchContentItems(
    filter: SearchContentItemsInputs
  ): Promise<Contracts.Result<ISearchableDTO<Array<IContentItemDTO>>>> {
    return this._context.searchContentItems(filter).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.searchContentItems",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<ISearchableDTO<Array<IContentItemDTO>>>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<ISearchableDTO<Array<IContentItemDTO>>>;
      }
    });
  }
  searchListentries(
    filter: SearchContentItemsInputs
  ): Promise<Contracts.Result<ISearchableDTO<Array<IContentItemDTO>>>> {
    return this._context.searchListentries(filter).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.searchListentries",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<ISearchableDTO<Array<IContentItemDTO>>>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<ISearchableDTO<Array<IContentItemDTO>>>;
      }
    });
  }

  deleteContentItem(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteContentItem(id).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.deleteContentItem",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<boolean>;
      }
    });
  }
  addContentItem(data: {
    description: string;
    name: string;
    folderId: string;
    dynamicProperties: Array<Partial<DTO.IDynamicPropertyDTO>>;
  }): Promise<Contracts.Result<DTO.IContentItemDTO | undefined>> {
    return this._context.addContentItem(data).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.addContentItem",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IContentItemDTO | undefined>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<DTO.IContentItemDTO | undefined>;
      }
    });
  }
  updateContentItem(
    data: Partial<DTO.IContentItemDTO>
  ): Promise<Contracts.Result<DTO.IContentItemDTO | undefined>> {
    return this._context.updateContentItem(data).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.updateContentItem",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IContentItemDTO | undefined>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<DTO.IContentItemDTO | undefined>;
      }
    });
  }
  addContentPlaces(
    data: Partial<DTO.IContentPlaceDTO>
  ): Promise<Contracts.Result<DTO.IContentPlaceDTO | undefined>> {
    return this._context.addContentPlaces(data).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.addContentPlaces",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IContentPlaceDTO | undefined>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<DTO.IContentPlaceDTO | undefined>;
      }
    });
  }
  updateContentPlaces(
    data: Partial<DTO.IContentPlaceDTO>
  ): Promise<Contracts.Result<DTO.IContentPlaceDTO | undefined>> {
    return this._context.updateContentPlaces(data).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.updateContentPlaces",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IContentPlaceDTO | undefined>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<DTO.IContentPlaceDTO | undefined>;
      }
    });
  }
  searchContentPlacesListentries(
    filter: SearchContentItemsInputs
  ): Promise<Contracts.Result<ISearchableDTO<Array<IContentPlaceDTO>>>> {
    return this._context
      .searchContentPlacesListentries(filter)
      .then((result) => {
        if (result?.error) {
          return {
            error: {
              code: "CmsServices.searchContentPlacesListentries",
              message: result.error?.message,
              trace: [result.error],
            },
          } as Contracts.Result<ISearchableDTO<Array<IContentPlaceDTO>>>;
        } else {
          return {
            data: result?.data,
          } as Contracts.Result<ISearchableDTO<Array<IContentPlaceDTO>>>;
        }
      });
  }
  deleteContentPlace(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteContentPlace(id).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.deleteContentPlace",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<boolean>;
      }
    });
  }
  createContentPublication(
    data: Partial<DTO.IContentPublicationDTO>
  ): Promise<Contracts.Result<DTO.IContentPublicationDTO | undefined>> {
    return this._context.createContentPublications(data).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.createContentPublication",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IContentPublicationDTO | undefined>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<DTO.IContentPublicationDTO | undefined>;
      }
    });
  }
  updateContentPublication(
    data: Partial<DTO.IContentPublicationDTO>
  ): Promise<Contracts.Result<DTO.IContentPublicationDTO | undefined>> {
    return this._context.updateContentPublication(data).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.updateContentPublication",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IContentPublicationDTO | undefined>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<DTO.IContentPublicationDTO | undefined>;
      }
    });
  }
  deleteContentPublications(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteContentPublications(id).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.deleteContentPublications",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<boolean>;
      }
    });
  }
  searchContentPublication(
    filter: SearchContentPublicationInputs
  ): Promise<Contracts.Result<ISearchableDTO<Array<IContentPublicationDTO>>>> {
    return this._context.searchContentPublication(filter).then((result) => {
      if (result?.error) {
        return {
          error: {
            code: "CmsServices.searchContentPublication",
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<ISearchableDTO<Array<IContentPublicationDTO>>>;
      } else {
        return {
          data: result?.data,
        } as Contracts.Result<ISearchableDTO<Array<IContentPublicationDTO>>>;
      }
    });
  }
}
