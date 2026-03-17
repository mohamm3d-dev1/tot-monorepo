import { IAddressDTO } from './Address';
import { IPropertyDTO } from './Property';
import { ISeoInfoDTO } from './SeoInfo';
import { IUserDTO } from './User';

export interface IMemberDTO {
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
   * @type {Array<IUserDTO>}
   * @memberof Member
   */
  securityAccounts?: Array<IUserDTO>;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  readonly objectType?: string;
  /**
   *
   * @type {Array<IPropertyDTO>}
   * @memberof Member
   */
  dynamicProperties?: Array<IPropertyDTO>;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  readonly seoObjectType?: string;
  /**
   *
   * @type {Array<ISeoInfoDTO>}
   * @memberof Member
   */
  seoInfos?: Array<ISeoInfoDTO>;
  /**
   *
   * @type {string}
   * @memberof Member
   */
  id?: string;

  businessCategory?: string;
  /**
   *
   * @type {Date}
   * @memberof Promotion
   */
  createdDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof Promotion
   */
  modifiedDate?: Date;
  /**
   *
   * @type {string}
   * @memberof Promotion
   */
  createdBy?: string;
  /**
   *
   * @type {string}
   * @memberof Promotion
   */
  modifiedBy?: string;
}
