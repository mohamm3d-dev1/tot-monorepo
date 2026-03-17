import { IAuditableDTO } from './AuditableDTO';
import { IFulfillmentCenterDTO } from './FulfillmentCenter';

export interface IProductFulfillmentCenterDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof ProductFulfillmentCenter
   */
  fulfillmentCenterId?: string;
  /**
   *
   * @type {string}
   * @memberof ProductFulfillmentCenter
   */
  fulfillmentCenterName?: string;
  /**
   *
   * @type {TotPlatformInventoryModuleCoreModelFulfillmentCenter}
   * @memberof FulfillmentCenter
   */
  fulfillmentCenter?: IFulfillmentCenterDTO;
  /**
   *
   * @type {string}
   * @memberof ProductFulfillmentCenter
   */
  productId?: string;
  /**
   *
   * @type {number}
   * @memberof ProductFulfillmentCenter
   */
  inStockQuantity?: number;
  /**
   *
   * @type {number}
   * @memberof ProductFulfillmentCenter
   */
  reservedQuantity?: number;
  /**
   *
   * @type {number}
   * @memberof ProductFulfillmentCenter
   */
  reorderMinQuantity?: number;
  /**
   *
   * @type {number}
   * @memberof ProductFulfillmentCenter
   */
  preorderQuantity?: number;
  /**
   *
   * @type {number}
   * @memberof ProductFulfillmentCenter
   */
  backorderQuantity?: number;
  /**
   *
   * @type {boolean}
   * @memberof ProductFulfillmentCenter
   */
  allowBackorder?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof ProductFulfillmentCenter
   */
  allowPreorder?: boolean;
  /**
   *
   * @type {number}
   * @memberof ProductFulfillmentCenter
   */
  inTransit?: number;
  /**
   *
   * @type {Date}
   * @memberof ProductFulfillmentCenter
   */
  preorderAvailabilityDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof ProductFulfillmentCenter
   */
  backorderAvailabilityDate?: Date;
  /**
   *
   * @type {TotPlatformInventoryModuleCoreModelInventoryStatus}
   * @memberof ProductFulfillmentCenter
   */
  status?: 'Disabled' | 'Enabled' | 'Ignored';
  /**
   *
   * @type {string}
   * @memberof ProductFulfillmentCenter
   */
  outerId?: string;
  /**
   *
   * @type {Date}
   * @memberof ProductFulfillmentCenter
   */
  createdDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof ProductFulfillmentCenter
   */
  modifiedDate?: Date;
  /**
   *
   * @type {string}
   * @memberof ProductFulfillmentCenter
   */
  createdBy?: string;
  /**
   *
   * @type {string}
   * @memberof ProductFulfillmentCenter
   */
  modifiedBy?: string;
  /**
   *
   * @type {string}
   * @memberof ProductFulfillmentCenter
   */
  id?: string;
}
