import { IAuditableDTO } from './AuditableDTO';

export interface IDescriptionDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof IDescriptionDTO
   */
  content: string;
  /**
   *
   * @type {string}
   * @memberof IDescriptionDTO
   */
  descriptionType?: string;
  /**
   *
   * @type {string}
   * @memberof IDescriptionDTO
   */
  languageCode?: string;
  /**
   *
   * @type {boolean}
   * @memberof IDescriptionDTO
   */
  isInherited?: boolean;
  /**
   *
   * @type {string}
   * @memberof IDescriptionDTO
   */
  id?: string;
}
