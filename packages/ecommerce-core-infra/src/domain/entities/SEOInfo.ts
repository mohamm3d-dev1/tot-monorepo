import { AuditableEntity } from './AuditableEntity';

export type SEOInfo = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof SEOInfo
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof SEOInfo
   */
  semanticUrl?: string;
  /**
   *
   * @type {string}
   * @memberof SEOInfo
   */
  pageTitle?: string;
  /**
   *
   * @type {string}
   * @memberof SEOInfo
   */
  metaDescription?: string;
  /**
   *
   * @type {string}
   * @memberof SEOInfo
   */
  imageAltDescription?: string;
  /**
   *
   * @type {string}
   * @memberof SEOInfo
   */
  metaKeywords?: string;
  /**
   *
   * @type {string}
   * @memberof SEOInfo
   */
  storeId?: string;
  /**
   *
   * @type {string}
   * @memberof SEOInfo
   */
  objectId?: string;
  /**
   *
   * @type {string}
   * @memberof SEOInfo
   */
  objectType?: string;
  /**
   *
   * @type {boolean}
   * @memberof SEOInfo
   */
  isActive?: boolean;
  /**
   *
   * @type {string}
   * @memberof SEOInfo
   */
  languageCode?: string;
  /**
   *
   * @type {string}
   * @memberof SEOInfo
   */
  id?: string;
};
