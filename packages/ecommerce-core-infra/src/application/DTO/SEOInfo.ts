import { IAuditableDTO } from './AuditableDTO';

export interface ISEOInfoDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof ISEOInfoDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof ISEOInfoDTO
   */
  semanticUrl?: string;
  /**
   *
   * @type {string}
   * @memberof ISEOInfoDTO
   */
  pageTitle?: string;
  /**
   *
   * @type {string}
   * @memberof ISEOInfoDTO
   */
  metaDescription?: string;
  /**
   *
   * @type {string}
   * @memberof ISEOInfoDTO
   */
  imageAltDescription?: string;
  /**
   *
   * @type {string}
   * @memberof ISEOInfoDTO
   */
  metaKeywords?: string;
  /**
   *
   * @type {string}
   * @memberof ISEOInfoDTO
   */
  storeId?: string;
  /**
   *
   * @type {string}
   * @memberof ISEOInfoDTO
   */
  objectId?: string;
  /**
   *
   * @type {string}
   * @memberof ISEOInfoDTO
   */
  objectType?: string;
  /**
   *
   * @type {boolean}
   * @memberof ISEOInfoDTO
   */
  isActive?: boolean;
  /**
   *
   * @type {string}
   * @memberof ISEOInfoDTO
   */
  languageCode?: string;
  /**
   *
   * @type {string}
   * @memberof ISEOInfoDTO
   */
  id?: string;
}
