import { AuditableEntity } from './AuditableEntity';
import { CatalogDynamicProperty } from './DynamicProperty';
import { Language } from './Language';

export type Catalog = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Catalog
   */
  name?: string;
  /**
   *
   * @type {boolean}
   * @memberof Catalog
   */
  isVirtual?: boolean;
  /**
   *
   * @type {string}
   * @memberof Catalog
   */
  outerId?: string;
  /**
   *
   * @type {Language}
   * @memberof Catalog
   */
  defaultLanguage?: Language;
  /**
   *
   * @type {Array<Language>}
   * @memberof Catalog
   */
  languages?: Array<Language>;
  /**
   *
   * @type {Array<DynamicProperty>}
   * @memberof Catalog
   */
  properties?: Array<CatalogDynamicProperty>;
  /**
   *
   * @type {string}
   * @memberof Catalog
   */
  id?: string;
};
