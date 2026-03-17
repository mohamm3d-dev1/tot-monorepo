import { AuditableEntity } from './AuditableEntity';

export type Description = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Description
   */
  content?: string;
  /**
   *
   * @type {string}
   * @memberof Description
   */
  descriptionType?: string;
  /**
   *
   * @type {string}
   * @memberof Description
   */
  languageCode?: string;
  /**
   *
   * @type {boolean}
   * @memberof Description
   */
  isInherited?: boolean;
  /**
   *
   * @type {string}
   * @memberof Description
   */
  id?: string;
};
