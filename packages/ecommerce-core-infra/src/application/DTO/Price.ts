import { IAuditableDTO } from './AuditableDTO';
import { IPriceListDTO } from './PriceList';

export interface IPriceDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof IPriceDTO
   */
  pricelistId?: string;
  /**
   *
   * @type {IPriceListDTO}
   * @memberof IPriceDTO
   */
  pricelist?: IPriceListDTO;
  /**
   *
   * @type {string}
   * @memberof IPriceDTO
   */
  currency?: string;
  /**
   *
   * @type {string}
   * @memberof IPriceDTO
   */
  productId?: string;
  /**
   *
   * @type {number}
   * @memberof IPriceDTO
   */
  sale?: number;
  /**
   *
   * @type {number}
   * @memberof IPriceDTO
   */
  list?: number;
  /**
   *
   * @type {number}
   * @memberof IPriceDTO
   */
  minQuantity?: number;
  /**
   *
   * @type {Date}
   * @memberof IPriceDTO
   */
  startDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof IPriceDTO
   */
  endDate?: Date;
  /**
   *
   * @type {number}
   * @memberof IPriceDTO
   */
  effectiveValue?: number;
  /**
   *
   * @type {string}
   * @memberof IPriceDTO
   */
  outerId?: string;

  /**
   *
   * @type {string}
   * @memberof IPriceDTO
   */
  id?: string;
}
