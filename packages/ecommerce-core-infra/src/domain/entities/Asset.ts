import { AuditableEntity } from './AuditableEntity';
import { SEOInfo } from './SEOInfo';

export type Asset = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Asset
   */
  mimeType?: string;
  /**
   *
   * @type {number}
   * @memberof Asset
   */
  size?: number;
  /**
   *
   * @type {string}
   * @memberof Asset
   */
  readableSize?: string;
  /**
   *
   * @type {string}
   * @memberof Asset
   */
  binaryData?: string;
  /**
   *
   * @type {string}
   * @memberof IAssetDTO
   */
  altText?: string;
  /**
   *
   * @type {string}
   * @memberof Asset
   */
  relativeUrl?: string;
  /**
   *
   * @type {string}
   * @memberof Asset
   */
  url?: string;
  /**
   *
   * @type {string}
   * @memberof Asset
   */
  description?: string;
  /**
   *
   * @type {number}
   * @memberof Asset
   */
  sortOrder?: number;
  /**
   *
   * @type {string}
   * @memberof Asset
   */
  typeId?: string;
  /**
   *
   * @type {string}
   * @memberof Asset
   */
  group?: string;
  /**
   *
   * @type {string}
   * @memberof Asset
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof Asset
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof Asset
   */
  languageCode?: string;
  /**
   *
   * @type {boolean}
   * @memberof Asset
   */
  isInherited?: boolean;
  /**
   *
   * @type {string}
   * @memberof Asset
   */
  seoObjectType?: string;
  /**
   *
   * @type {Array<SEOInfo>}
   * @memberof Asset
   */
  seoInfos?: Array<SEOInfo>;
  /**
   *
   * @type {string}
   * @memberof Asset
   */
  id?: string;
};
