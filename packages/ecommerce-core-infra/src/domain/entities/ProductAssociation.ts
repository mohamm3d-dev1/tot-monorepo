import { Asset } from './Asset';

export type ProductAssociation = {
  /**
   *
   * @type {string}
   * @memberof ProductAssociation
   */
  type?: string;
  /**
   *
   * @type {number}
   * @memberof ProductAssociation
   */
  priority?: number;
  /**
   *
   * @type {number}
   * @memberof ProductAssociation
   */
  quantity?: number;
  /**
   *
   * @type {string}
   * @memberof ProductAssociation
   */
  itemId?: string;
  /**
   *
   * @type {string}
   * @memberof ProductAssociation
   */
  associatedObjectId?: string;
  /**
   *
   * @type {string}
   * @memberof ProductAssociation
   */
  associatedObjectType?: string;
  /**
   *
   * @type {string}
   * @memberof ProductAssociation
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof ProductAssociation
   */
  associatedObjectName?: string;
  /**
   *
   * @type {string}
   * @memberof ProductAssociation
   */
  associatedObjectImg?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof ProductAssociation
   */
  tags?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof ProductAssociation
   */
  imgSrc?: string;
  /**
   *
   * @type {Array<Asset>}
   * @memberof ProductAssociation
   */
  images?: Array<Asset>;
  /**
   *
   * @type {string}
   * @memberof ProductAssociation
   */
  id?: string;
};
