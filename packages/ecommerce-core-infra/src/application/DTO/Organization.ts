import { IAddressDTO } from './Address';
import { IAuditableDTO } from './AuditableDTO';
import { IDynamicPropertyDTO } from './DynamicProperty';
import { INoteDTO } from './Note';
import { ISEOInfoDTO } from './SEOInfo';

export interface IOrganizationDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof IOrganizationDTO
   */
  description?: string;
  /**
   *
   * @type {string}
   * @memberof IOrganizationDTO
   */
  businessCategory?: string;
  /**
   *
   * @type {string}
   * @memberof IOrganizationDTO
   */
  ownerId?: string;
  /**
   *
   * @type {string}
   * @memberof IOrganizationDTO
   */
  parentId?: string;
  /**
   *
   * @type {string}
   * @memberof IOrganizationDTO
   */
  objectType?: string;
  /**
   *
   * @type {string}
   * @memberof IOrganizationDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof IOrganizationDTO
   */
  memberType?: string;
  /**
   *
   * @type {string}
   * @memberof IOrganizationDTO
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof IOrganizationDTO
   */
  status?: string;
  /**
   *
   * @type {Array<IAddressDTO>}
   * @memberof IOrganizationDTO
   */
  addresses?: Array<IAddressDTO>;
  /**
   *
   * @type {Array<string>}
   * @memberof IOrganizationDTO
   */
  phones?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof IOrganizationDTO
   */
  emails?: Array<string>;
  /**
   *
   * @type {Array<INoteDTO>}
   * @memberof IOrganizationDTO
   */
  notes?: Array<INoteDTO>;
  /**
   *
   * @type {Array<string>}
   * @memberof IOrganizationDTO
   */
  groups?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof IOrganizationDTO
   */
  iconUrl?: string;
  /**
   *
   * @type {Array<IDynamicPropertyDTO>}
   * @memberof IOrganizationDTO
   */
  dynamicProperties?: Array<IDynamicPropertyDTO>;
  /**
   *
   * @type {string}
   * @memberof IOrganizationDTO
   */
  seoObjectType?: string;
  /**
   *
   * @type {Array<ISEOInfoDTO>}
   * @memberof IOrganizationDTO
   */
  seoInfos?: Array<ISEOInfoDTO>;

  /**
   *
   * @type {string}
   * @memberof IOrganizationDTO
   */
  id?: string;
}
