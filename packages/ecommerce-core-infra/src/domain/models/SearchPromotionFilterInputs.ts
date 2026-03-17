import { HasPaginationInputs } from './HasPaginationInputs';

/**
 *
 * @export
 * @interface SearchPromotionFilterInputs
 */
export type SearchPromotionFilterInputs = HasPaginationInputs & {
  /**
   *
   * @type {boolean}
   * @memberof SearchPromotionFilterInputs
   */
  onlyActive?: boolean;
  /**
   *
   * @type {string}
   * @memberof SearchPromotionFilterInputs
   */
  store?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof SearchPromotionFilterInputs
   */
  storeIds?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof SearchPromotionFilterInputs
   */
  responseGroup?: string;
  /**
   *
   * @type {string}
   * @memberof SearchPromotionFilterInputs
   */
  objectType?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof SearchPromotionFilterInputs
   */
  objectTypes?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof SearchPromotionFilterInputs
   */
  objectIds?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof SearchPromotionFilterInputs
   */
  keyword?: string;
  /**
   *
   * @type {string}
   * @memberof SearchPromotionFilterInputs
   */
  searchPhrase?: string;
  /**
   *
   * @type {string}
   * @memberof SearchPromotionFilterInputs
   */
  languageCode?: string;
};
