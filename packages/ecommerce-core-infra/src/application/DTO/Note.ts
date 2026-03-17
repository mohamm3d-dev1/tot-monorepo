import { IAuditableDTO } from './AuditableDTO';

export interface INoteDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof INoteDTO
   */
  title?: string;
  /**
   *
   * @type {string}
   * @memberof INoteDTO
   */
  body?: string;
  /**
   *
   * @type {string}
   * @memberof INoteDTO
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof INoteDTO
   */
  id?: string;
}
