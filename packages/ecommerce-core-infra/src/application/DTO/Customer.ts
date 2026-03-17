import { IAddressDTO } from './Address';
import { IAuditableDTO } from './AuditableDTO';
import { IDynamicPropertyDTO } from './DynamicProperty';
import { INoteDTO } from './Note';
import { ISEOInfoDTO } from './SEOInfo';
import { ISecurityUserDTO } from './SecurityUser';

export interface ICustomerDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  salutation?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  fullName?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  firstName?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  middleName?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  lastName?: string;
  /**
   *
   * @type {Date}
   * @memberof ICustomerDTO
   */
  birthDate?: Date;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  defaultLanguage?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  timeZone?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof ICustomerDTO
   */
  organizations?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof ICustomerDTO
   */
  associatedOrganizations?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  taxPayerId?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  preferredDelivery?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  preferredCommunication?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  defaultShippingAddressId?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  defaultBillingAddressId?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  photoUrl?: string;
  /**
   *
   * @type {boolean}
   * @memberof ICustomerDTO
   */
  isAnonymized?: boolean;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  about?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  objectType?: string;
  /**
   *
   * @type {Array<ISecurityUserDTO>}
   * @memberof ICustomerDTO
   */
  securityAccounts?: Array<ISecurityUserDTO>;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  memberType?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  status?: string;
  /**
   *
   * @type {Array<Address>}
   * @memberof ICustomerDTO
   */
  addresses?: Array<IAddressDTO>;
  /**
   *
   * @type {Array<string>}
   * @memberof ICustomerDTO
   */
  phones?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof ICustomerDTO
   */
  emails?: Array<string>;
  /**
   *
   * @type {Array<Note>}
   * @memberof ICustomerDTO
   */
  notes?: Array<INoteDTO>;
  /**
   *
   * @type {Array<string>}
   * @memberof ICustomerDTO
   */
  groups?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  iconUrl?: string;
  /**
   *
   * @type {Array<DynamicProperty>}
   * @memberof ICustomerDTO
   */
  dynamicProperties?: Array<IDynamicPropertyDTO>;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  seoObjectType?: string;
  /**
   *
   * @type {Array<SEOInfo>}
   * @memberof ICustomerDTO
   */
  seoInfos?: Array<ISEOInfoDTO>;
  /**
   *
   * @type {string}
   * @memberof ICustomerDTO
   */
  id?: string;
}
