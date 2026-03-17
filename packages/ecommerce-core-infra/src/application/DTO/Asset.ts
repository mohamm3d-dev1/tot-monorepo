import { IAuditableDTO } from './AuditableDTO';
import { ISEOInfoDTO } from './SEOInfo';

export interface IAssetDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof IAssetDTO
   */
  mimeType?: string;
  /**
   *
   * @type {number}
   * @memberof IAssetDTO
   */
  size?: number;
  /**
   *
   * @type {string}
   * @memberof IAssetDTO
   */
  readableSize?: string;
  /**
   *
   * @type {string}
   * @memberof IAssetDTO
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
   * @memberof IAssetDTO
   */
  relativeUrl?: string;
  /**
   *
   * @type {string}
   * @memberof IAssetDTO
   */
  url?: string;
  /**
   *
   * @type {string}
   * @memberof IAssetDTO
   */
  description?: string;
  /**
   *
   * @type {number}
   * @memberof IAssetDTO
   */
  sortOrder?: number;
  /**
   *
   * @type {string}
   * @memberof IAssetDTO
   */
  typeId?: string;
  /**
   *
   * @type {string}
   * @memberof IAssetDTO
   */
  group?: string;
  /**
   *
   * @type {string}
   * @memberof IAssetDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof IAssetDTO
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof IAssetDTO
   */
  languageCode?: string;
  /**
   *
   * @type {boolean}
   * @memberof IAssetDTO
   */
  isInherited?: boolean;
  /**
   *
   * @type {string}
   * @memberof IAssetDTO
   */
  seoObjectType?: string;
  /**
   *
   * @type {Array<ISEOInfoDTO>}
   * @memberof IAssetDTO
   */
  seoInfos?: Array<ISEOInfoDTO>;
  /**
   *
   * @type {string}
   * @memberof IAssetDTO
   */
  id?: string;
}
