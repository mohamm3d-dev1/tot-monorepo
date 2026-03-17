import { IAuditableDTO } from './AuditableDTO';
import { ICatalogDynamicPropertyDTO } from './DynamicProperty';
import { ILanguageDTO } from './Language';

export interface ICatalogDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof ICatalogDTO
   */
  name?: string;
  /**
   *
   * @type {boolean}
   * @memberof ICatalogDTO
   */
  isVirtual?: boolean;
  /**
   *
   * @type {string}
   * @memberof ICatalogDTO
   */
  outerId?: string;
  /**
   *
   * @type {ILanguageDTO}
   * @memberof ICatalogDTO
   */
  defaultLanguage?: ILanguageDTO;
  /**
   *
   * @type {Array<ILanguageDTO>}
   * @memberof ICatalogDTO
   */
  languages?: Array<ILanguageDTO>;
  /**
   *
   * @type {Array<DynamicProperty>}
   * @memberof ICatalogDTO
   */
  properties?: Array<ICatalogDynamicPropertyDTO>;
  /**
   *
   * @type {string}
   * @memberof ICatalogDTO
   */
  id?: string;
}
