import { AuditableEntity } from './AuditableEntity';

export type Note = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Note
   */
  title?: string;
  /**
   *
   * @type {string}
   * @memberof Note
   */
  body?: string;
  /**
   *
   * @type {string}
   * @memberof Note
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof Note
   */
  id?: string;
};
