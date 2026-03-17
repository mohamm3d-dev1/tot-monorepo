import { IAddressDTO } from './Address';
import { IAuditableDTO } from './AuditableDTO';
import { IDynamicPropertyDTO } from './DynamicProperty';

export interface IFulfillmentCenterDTO extends IAuditableDTO {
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
   * @type {IAddressDTO}
   * @memberof Warehouse
   */
  address?: IAddressDTO;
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
   * @type {Array<IDynamicPropertyDTO>}
   * @memberof Warehouse
   */
  dynamicProperties?: Array<IDynamicPropertyDTO>;
  /**
   *
   * @type {string}
   * @memberof Warehouse
   */
  id?: string;
}
