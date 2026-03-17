import { AuditableEntity } from './AuditableEntity';
import { SEOInfo } from './SEOInfo';

type ListEntry = AuditableEntity & {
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
  productType?: string;
  objectType?: string;
  objectTypes?: Array<string>;

  isActive?: boolean;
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
   * @type {Array<SEOInfo>}
   * @memberof ListEntry
   */
  seoInfos?: Array<SEOInfo>;
  /**
   *
   * @type {string}
   * @memberof ListEntry
   */
  id?: string;
};

export type ListEntrySearchResult = {
  /**
   *
   * @type {Array<ListEntry>}
   * @memberof ListEntrySearchResult
   */
  readonly listEntries?: Array<ListEntry>;
  /**
   *
   * @type {number}
   * @memberof ListEntrySearchResult
   */
  totalCount?: number;
  /**
   *
   * @type {Array<ListEntry>}
   * @memberof ListEntrySearchResult
   */
  results?: Array<ListEntry>;
};
