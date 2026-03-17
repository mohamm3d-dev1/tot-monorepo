import { IAuditableDTO } from './AuditableDTO';
import { ISEOInfoDTO } from './SEOInfo';

export interface IListEntryDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof ListEntry
   */
  type?: string;
  /**
   *
   * @type {boolean}
   * @memberof ListEntry
   */
  isActive?: boolean;
  productType?: string;
  objectType?: string;
  objectTypes?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof ListEntry
   */
  imageUrl?: string;
  /**
   *
   * @type {string}
   * @memberof ListEntry
   */
  code?: string;
  /**
   *
   * @type {string}
   * @memberof ListEntry
   */
  name?: string;
  /**
   *
   * @type {Array<any>}
   * @memberof ListEntry
   */
  links?: Array<any>;
  /**
   *
   * @type {Array<string>}
   * @memberof ListEntry
   */
  outline?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof ListEntry
   */
  path?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof ListEntry
   */
  catalogId?: string;
  /**
   *
   * @type {string}
   * @memberof ListEntry
   */
  seoObjectType?: string;
  /**
   *
   * @type {Array<ISEOInfoDTO>}
   * @memberof ListEntry
   */
  seoInfos?: Array<ISEOInfoDTO>;
  /**
   *
   * @type {string}
   * @memberof ListEntry
   */
  id?: string;
}

export interface IListEntrySearchResultDTO {
  /**
   *
   * @type {Array<ListEntry>}
   * @memberof ListEntrySearchResult
   */
  readonly listEntries?: Array<IListEntryDTO>;
  /**
   *
   * @type {number}
   * @memberof ListEntrySearchResult
   */
  totalCount?: number;
  /**
   *
   * @type {Array<IListEntryDTO>}
   * @memberof ListEntrySearchResult
   */
  results?: Array<IListEntryDTO>;
}
