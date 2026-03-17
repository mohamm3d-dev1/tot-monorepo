import { IAuditableDTO } from './AuditableDTO';
import { IDescriptionDTO } from './Description';
import { ICatalogDynamicPropertyDTO } from './DynamicProperty';
import { IExcludedPropertyDTO } from './ExcludedProperty';
import { IOutlineItemDTO } from './OutlineItem';
import { ISEOInfoDTO } from './SEOInfo';
import { IAssetDTO } from './Asset';

export interface ICategoryDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof ICategoryDTO
   */
  catalogId?: string;
  /**
   *
   * @type {string}
   * @memberof ICategoryDTO
   */
  parentId?: string;
  /**
   *
   * @type {string}
   * @memberof ICategoryDTO
   */
  code?: string;
  /**
   *
   * @type {string}
   * @memberof ICategoryDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof ICategoryDTO
   */
  readonly outline?: string;
  /**
   *
   * @type {string}
   * @memberof ICategoryDTO
   */
  path?: string;
  /**
   *
   * @type {boolean}
   * @memberof ICategoryDTO
   */
  isVirtual?: boolean;
  /**
   *
   * @type {number}
   * @memberof ICategoryDTO
   */
  level?: number;
  /**
   *
   * @type {string}
   * @memberof ICategoryDTO
   */
  packageType?: string;
  /**
   *
   * @type {number}
   * @memberof ICategoryDTO
   */
  priority?: number;
  /**
   *
   * @type {boolean}
   * @memberof ICategoryDTO
   */
  isActive?: boolean;
  /**
   *
   * @type {string}
   * @memberof ICategoryDTO
   */
  outerId?: string;
  /**
   *
   * @type {Array<ICatalogDynamicPropertyDTO>}
   * @memberof ICategoryDTO
   */
  properties?: Array<ICatalogDynamicPropertyDTO>;
  /**
   *
   * @type {Array<IExcludedPropertyDTO>}
   * @memberof ICategoryDTO
   */
  excludedProperties?: Array<IExcludedPropertyDTO>;
  /**
   *
   * @type {Array<any>}
   * @memberof ICategoryDTO
   */
  links?: Array<any>;
  /**
   *
   * @type {string}
   * @memberof ICategoryDTO
   */
  taxType?: string;
  /**
   *
   * @type {string}
   * @memberof ICategoryDTO
   */
  readonly seoObjectType?: string;
  /**
   *
   * @type {Array<ISEOInfoDTO>}
   * @memberof ICategoryDTO
   */
  seoInfos?: Array<ISEOInfoDTO>;
  /**
   *
   * @type {boolean}
   * @memberof ICategoryDTO
   */
  enableDescription?: boolean;
  /**
   *
   * @type {Array<IDescriptionDTO>}
   * @memberof ICategoryDTO
   */
  descriptions?: Array<IDescriptionDTO>;
  /**
   *
   * @type {string}
   * @memberof ICategoryDTO
   */
  readonly imgSrc?: string;
  /**
   *
   * @type {Array<Asset>}
   * @memberof ICategoryDTO
   */
  images?: Array<IAssetDTO>;
  /**
   *
   * @type {Array<OutlineItem>}
   * @memberof ICategoryDTO
   */
  outlines?: Array<{ items?: Array<IOutlineItemDTO> }>;
  /**
   *
   * @type {boolean}
   * @memberof ICategoryDTO
   */
  readonly isInherited?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof ICategoryDTO
   */
  readonly parentIsActive?: boolean;
  /**
   *
   * @type {string}
   * @memberof ICategoryDTO
   */
  id?: string;
}
