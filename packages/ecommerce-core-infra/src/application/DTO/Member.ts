import { IAddressDTO } from './Address';
import { IAuditableDTO } from './AuditableDTO';
import { IDynamicPropertyDTO } from './DynamicProperty';
import { INoteDTO } from './Note';
import { ISEOInfoDTO } from './SEOInfo';
import { ISecurityUserDTO } from './SecurityUser';

export interface IMemberDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof Member
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  memberType?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  description?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  siteUrl?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  groupName?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  logoUrl?: string;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  status?: string;
  /**
   *
   * @type {Array<IAddressDTO>}
   * @memberof Member
   */
  addresses?: Array<IAddressDTO>;
  /**
   *
   * @type {Array<string>}
   * @memberof Member
   */
  phones?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof Member
   */
  emails?: Array<string>;
  /**
   *
   * @type {Array<INoteDTO>}
   * @memberof Member
   */
  notes?: Array<INoteDTO>;
  /**
   *
   * @type {Array<string>}
   * @memberof Member
   */
  groups?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  iconUrl?: string;
  /**
   *
   * @type {Array<ISecurityUserDTO>}
   * @memberof ICustomerDTO
   */
  securityAccounts?: Array<ISecurityUserDTO>;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  readonly objectType?: string;
  /**
   *
   * @type {Array<IDynamicPropertyDTO>}
   * @memberof Member
   */
  dynamicProperties?: Array<IDynamicPropertyDTO>;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  readonly seoObjectType?: string;
  /**
   *
   * @type {Array<ISEOInfoDTO>}
   * @memberof Member
   */
  seoInfos?: Array<ISEOInfoDTO>;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  id?: string;

  businessCategory?: string;
}
