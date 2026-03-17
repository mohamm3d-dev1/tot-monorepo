import {
  ContentItem,
  ContentPlace,
  ContentPublication,
  DynamicProperty,
  Menu,
  SearchableEntity,
} from "../entities";
import { Result, SearchContentItemsInputs } from "../models";
import { SearchContentPublicationInputs } from "../models/SearchContentPublicationInputs";
import { IEntityBaseRepository } from "./EntityBaseRepository";

export interface ICmsRepository extends IEntityBaseRepository {
  searchMenus: (storeId?: string) => Promise<Result<Array<Menu>> | undefined>;

  addMenu: (
    data: Partial<Menu>,
    storeId?: string
  ) => Promise<Result<Menu | undefined>>;

  updateMenu: (
    data: Partial<Menu>,
    storeId?: string
  ) => Promise<Result<Menu | undefined>>;

  deleteMenu: (id: string, storeId?: string) => Promise<Result<boolean>>;

  getMenu: (id: string, storeId?: string) => Promise<Result<Menu | undefined>>;

  checkMenuName: (name: string, storeId?: string) => Promise<Result<boolean>>;

  searchContentItems: (
    filter: SearchContentItemsInputs
  ) => Promise<Result<SearchableEntity<Array<ContentItem>>>>;

  searchListentries: (
    filter: SearchContentItemsInputs
  ) => Promise<Result<SearchableEntity<Array<ContentItem>>>>;

  addContentItem: (data: {
    description: string;
    name: string;
    folderId: string;
    dynamicProperties: Array<Partial<DynamicProperty>>;
  }) => Promise<Result<ContentItem | undefined>>;

  updateContentItem: (
    data: Partial<ContentItem>
  ) => Promise<Result<ContentItem | undefined>>;

  deleteContentItem: (id: string) => Promise<Result<boolean>>;

  addContentPlaces: (
    data: Partial<ContentPlace>
  ) => Promise<Result<ContentPlace | undefined>>;
  updateContentPlaces: (
    data: Partial<ContentPlace>
  ) => Promise<Result<ContentPlace | undefined>>;
  searchContentPlacesListentries: (
    filter: SearchContentItemsInputs
  ) => Promise<Result<SearchableEntity<Array<ContentPlace>>>>;

  deleteContentPlace: (id: string) => Promise<Result<boolean>>;
  deleteContentPublications: (id: string) => Promise<Result<boolean>>;
  searchContentPublication: (
    filter: SearchContentPublicationInputs
  ) => Promise<Result<SearchableEntity<Array<ContentPublication>>>>;
  createContentPublications: (
    data: Partial<ContentPublication>
  ) => Promise<Result<ContentPublication | undefined>>;
  updateContentPublication: (
    data: Partial<ContentPublication>
  ) => Promise<Result<ContentPublication | undefined>>;
}
