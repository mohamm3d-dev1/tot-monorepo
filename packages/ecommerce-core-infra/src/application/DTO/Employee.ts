import { IAddressDTO } from './Address';
import { IAuditableDTO } from './AuditableDTO';
import { IDynamicPropertyDTO } from './DynamicProperty';
import { INoteDTO } from './Note';
import { ISEOInfoDTO } from './SEOInfo';
import { ISecurityUserDTO } from './SecurityUser';

export interface IEmployeeDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  salutation?: string;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  fullName?: string;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  firstName?: string;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  middleName?: string;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  lastName?: string;
  /**
   *
   * @type {Date}
   * @memberof IEmployeeDTO
   */
  birthDate?: Date;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  defaultLanguage?: string;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  timeZone?: string;
  /**
   *
   * @type {Array<string>}
   * @memberof IEmployeeDTO
   */
  organizations?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  employeeType?: string;
  /**
   *
   * @type {boolean}
   * @memberof IEmployeeDTO
   */
  isActive?: boolean;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  photoUrl?: string;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  objectType?: string;
  /**
   *
   * @type {Array<ISecurityUserDTO>}
   * @memberof IEmployeeDTO
   */
  securityAccounts?: Array<ISecurityUserDTO>;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  memberType?: string;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  outerId?: string;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  status?: string;
  /**
   *
   * @type {Array<IAddressDTO>}
   * @memberof IEmployeeDTO
   */
  addresses?: Array<IAddressDTO>;
  /**
   *
   * @type {Array<string>}
   * @memberof IEmployeeDTO
   */
  phones?: Array<string>;
  /**
   *
   * @type {Array<string>}
   * @memberof IEmployeeDTO
   */
  emails?: Array<string>;
  /**
   *
   * @type {Array<INoteDTO>}
   * @memberof IEmployeeDTO
   */
  notes?: Array<INoteDTO>;
  /**
   *
   * @type {Array<string>}
   * @memberof IEmployeeDTO
   */
  groups?: Array<string>;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  iconUrl?: string;
  /**
   *
   * @type {Array<IDynamicPropertyDTO>}
   * @memberof IEmployeeDTO
   */
  dynamicProperties?: Array<IDynamicPropertyDTO>;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  seoObjectType?: string;
  /**
   *
   * @type {Array<ISEOInfoDTO>}
   * @memberof IEmployeeDTO
   */
  seoInfos?: Array<ISEOInfoDTO>;
  /**
   *
   * @type {string}
   * @memberof IEmployeeDTO
   */
  id?: string;
}
