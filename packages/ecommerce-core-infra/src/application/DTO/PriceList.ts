import { IAuditableDTO } from './AuditableDTO';
import { IPriceDTO } from './Price';
import { IPriceAssignmentDTO } from './PriceAssignment';

export interface IPriceListDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof IPriceListDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof IPriceListDTO
   */
  description?: string;
  /**
   *
   * @type {string}
   * @memberof IPriceListDTO
   */
  currency?: string;
  /**
   *
   * @type {string}
   * @memberof IPriceListDTO
   */
  outerId?: string;
  /**
   *
   * @type {number}
   * @memberof IPriceListDTO
   */
  priority?: number;
  /**
   *
   * @type {Array<Price>}
   * @memberof IPriceListDTO
   */
  prices?: Array<IPriceDTO>;
  /**
   *
   * @type {Array<IPriceAssignmentDTO>}
   * @memberof IPriceListDTO
   */
  assignments?: Array<IPriceAssignmentDTO>;
  /**
   *
   * @type {string}
   * @memberof IPriceListDTO
   */
  id?: string;
}
