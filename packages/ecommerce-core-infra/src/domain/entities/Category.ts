import { Asset } from './Asset';
import { AuditableEntity } from './AuditableEntity';
import { Description } from './Description';
import { CatalogDynamicProperty } from './DynamicProperty';
import { ExcludedProperty } from './ExcludedProperty';
import { OutlineItem } from './OutlineItem';
import { SEOInfo } from './SEOInfo';

export type Category = AuditableEntity & {
  /**
   *
   * @type {string}
   * @memberof Category
   */
  catalogId?: string;
  /**
   *
   * @type {string}
   * @memberof Category
   */
  parentId?: string;
  /**
   *
   * @type {string}
   * @memberof Category
   */
  code?: string;
  /**
   *
   * @type {string}
   * @memberof Category
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof Category
   */
  readonly outline?: string;
  /**
   *
   * @type {string}
   * @memberof Category
   */
  path?: string;
  /**
   *
   * @type {boolean}
   * @memberof Category
   */
  isVirtual?: boolean;
  /**
   *
   * @type {number}
   * @memberof Category
   */
  level?: number;
  /**
   *
   * @type {string}
   * @memberof Category
   */
  packageType?: string;
  /**
   *
   * @type {number}
   * @memberof Category
   */
  priority?: number;
  /**
   *
   * @type {boolean}
   * @memberof Category
   */
  isActive?: boolean;
  /**
   *
   * @type {string}
   * @memberof Category
   */
  outerId?: string;
  /**
   *
   * @type {Array<DynamicProperty>}
   * @memberof Category
   */
  properties?: Array<CatalogDynamicProperty>;
  /**
   *
   * @type {Array<ExcludedProperty>}
   * @memberof Category
   */
  excludedProperties?: Array<ExcludedProperty>;
  /**
   *
   * @type {Array<any>}
   * @memberof Category
   */
  links?: Array<any>;
  /**
   *
   * @type {string}
   * @memberof Category
   */
  taxType?: string;
  /**
   *
   * @type {string}
   * @memberof Category
   */
  readonly seoObjectType?: string;
  /**
   *
   * @type {Array<SEOInfo>}
   * @memberof Category
   */
  seoInfos?: Array<SEOInfo>;
  /**
   *
   * @type {boolean}
   * @memberof Category
   */
  enableDescription?: boolean;
  /**
   *
   * @type {Array<Description>}
   * @memberof Category
   */
  descriptions?: Array<Description>;
  /**
   *
   * @type {string}
   * @memberof Category
   */
  readonly imgSrc?: string;
  /**
   *
   * @type {Array<Asset>}
   * @memberof Category
   */
  images?: Array<Asset>;
  /**
   *
   * @type {Array<OutlineItem>}
   * @memberof Category
   */
  outlines?: Array<{ items?: Array<OutlineItem> }>;
  /**
   *
   * @type {boolean}
   * @memberof Category
   */
  readonly isInherited?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof Category
   */
  readonly parentIsActive?: boolean;
  /**
   *
   * @type {string}
   * @memberof Category
   */
  id?: string;
};
