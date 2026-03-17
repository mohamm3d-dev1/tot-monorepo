import { IRepositories } from "../../domain";
import { IBaseService } from ".";
import { Result } from "./Result";
import { DTO } from "../types";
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

export abstract class ICmsService extends IBaseService<IRepositories.ICmsRepository> {
  abstract searchMenus(storeId?: string): Promise<Result<Array<DTO.IMenuDTO>>>;

  abstract addMenu(
    data: Partial<DTO.IMenuDTO>,
    storeId?: string
  ): Promise<Result<DTO.IMenuDTO | undefined>>;

  abstract updateMenu(
    data: Partial<DTO.IMenuDTO>,
    storeId?: string
  ): Promise<Result<DTO.IMenuDTO | undefined>>;

  abstract deleteMenu(id: string, storeId?: string): Promise<Result<boolean>>;

  abstract getMenu(
    id: string,
    storeId?: string
  ): Promise<Result<DTO.IMenuDTO | undefined>>;

  abstract checkMenuName(
    name: string,
    storeId?: string
  ): Promise<Result<boolean>>;

  abstract searchContentItems(
    filter: SearchContentItemsInputs
  ): Promise<Result<ISearchableDTO<Array<IContentItemDTO>>>>;

  abstract searchListentries(
    filter: SearchContentItemsInputs
  ): Promise<Result<ISearchableDTO<Array<IContentItemDTO>>>>;

  abstract deleteContentItem(id: string): Promise<Result<boolean>>;

  abstract addContentItem(data: {
    description: string;
    name: string;
    folderId: string;
    dynamicProperties: Array<Partial<DTO.IDynamicPropertyDTO>>;
  }): Promise<Result<DTO.IContentItemDTO | undefined>>;

  abstract updateContentItem(
    data: Partial<DTO.IContentItemDTO>
  ): Promise<Result<DTO.IContentItemDTO | undefined>>;

  abstract addContentPlaces(
    data: Partial<DTO.IContentPlaceDTO>
  ): Promise<Result<DTO.IContentPlaceDTO | undefined>>;

  abstract updateContentPlaces(
    data: Partial<DTO.IContentPlaceDTO>
  ): Promise<Result<DTO.IContentPlaceDTO | undefined>>;

  abstract searchContentPlacesListentries(
    filter: SearchContentItemsInputs
  ): Promise<Result<ISearchableDTO<Array<IContentPlaceDTO>>>>;

  abstract deleteContentPlace(id: string): Promise<Result<boolean>>;

  abstract updateContentPublication(
    data: Partial<DTO.IContentPublicationDTO>
  ): Promise<Result<DTO.IContentPublicationDTO | undefined>>;
  abstract createContentPublication(
    data: Partial<DTO.IContentPublicationDTO>
  ): Promise<Result<DTO.IContentPublicationDTO | undefined>>;
  abstract deleteContentPublications(id: string): Promise<Result<boolean>>;

  abstract searchContentPublication(
    filter: SearchContentPublicationInputs
  ): Promise<Result<ISearchableDTO<Array<IContentPublicationDTO>>>>;
}
