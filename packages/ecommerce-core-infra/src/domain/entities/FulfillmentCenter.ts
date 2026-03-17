import { Address } from './Address';
import { AuditableEntity } from './AuditableEntity';
import { DynamicProperty } from './DynamicProperty';

export type FulfillmentCenter = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Warehouse
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof Warehouse
   */
  description?: string;
  /**
   *
   * @type {string}
   * @memberof Warehouse
   */
  shortDescription?: string;
  /**
   *
   * @type {string}
   * @memberof Warehouse
   */
  geoLocation?: string;
  /**
   *
   * @type {Address}
   * @memberof Warehouse
   */
  address?: Address;
  /**
   *
   * @type {string}
   * @memberof Warehouse
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof Warehouse
   */
  organizationId?: string;
  /**
   *
   * @type {string}
   * @memberof Warehouse
   */
  objectType?: string;
  /**
   *
   * @type {Array<DynamicProperty>}
   * @memberof Warehouse
   */
  dynamicProperties?: Array<DynamicProperty>;
  /**
   *
   * @type {string}
   * @memberof Warehouse
   */
  id?: string;
};
