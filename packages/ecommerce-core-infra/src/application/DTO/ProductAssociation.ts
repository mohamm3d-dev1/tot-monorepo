import { IAssetDTO } from './Asset';

export interface IProductAssociationDTO {
  /**
   *
   * @type {string}
   * @memberof IProductAssociationDTO
   */
  type?: string;
  /**
   *
   * @type {number}
   * @memberof IProductAssociationDTO
   */
  priority?: number;
  /**
   *
   * @type {number}
   * @memberof IProductAssociationDTO
   */
  quantity?: number;
  /**
   *
   * @type {string}
   * @memberof IProductAssociationDTO
   */
  itemId?: string;
  /**
   *
   * @type {string}
   * @memberof IProductAssociationDTO
   */
  associatedObjectId?: string;
  /**
   *
   * @type {string}
   * @memberof IProductAssociationDTO
   */
  associatedObjectType?: string;
  /**
   *
   * @type {string}
   * @memberof IProductAssociationDTO
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof IProductAssociationDTO
   */
  associatedObjectName?: string;
  /**
   *
   * @type {string}
   * @memberof IProductAssociationDTO
   */
  associatedObjectImg?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof IProductAssociationDTO
   */
  tags?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof IProductAssociationDTO
   */
  imgSrc?: string;
  /**
   *
   * @type {Array<IAssetDTO>}
   * @memberof IProductAssociationDTO
   */
  images?: Array<IAssetDTO>;
  /**
   *
   * @type {string}
   * @memberof IProductAssociationDTO
   */
  id?: string;
}
