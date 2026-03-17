import { IAuditableDTO } from './AuditableDTO';
import { IConditionTreeDTO } from './ConditionTree';
import { IPriceListDTO } from './PriceList';

export interface IPriceAssignmentDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof IPriceAssignmentDTO
   */
  catalogId?: string;
  /**
   *
   * @type {string}
   * @memberof IPriceAssignmentDTO
   */
  storeId?: string;
  /**
   *
   * @type {string}
   * @memberof IPriceAssignmentDTO
   */
  pricelistId?: string;
  /**
   *
   * @type {IPriceListDTO}
   * @memberof IPriceAssignmentDTO
   */
  pricelist?: IPriceListDTO;
  /**
   *
   * @type {string}
   * @memberof IPriceAssignmentDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof IPriceAssignmentDTO
   */
  description?: string;
  /**
   *
   * @type {number}
   * @memberof IPriceAssignmentDTO
   */
  priority?: number;
  /**
   *
   * @type {Date}
   * @memberof IPriceAssignmentDTO
   */
  startDate?: Date;
  /**
   *
   * @type {Date}
   * @memberof IPriceAssignmentDTO
   */
  endDate?: Date;
  /**
   *
   * @type {IConditionTreeDTO}
   * @memberof IPriceAssignmentDTO
   */
  dynamicExpression?: IConditionTreeDTO;
  /**
   *
   * @type {string}
   * @memberof IPriceAssignmentDTO
   */
  outerId?: string;

  /**
   *
   * @type {string}
   * @memberof IPriceAssignmentDTO
   */
  id?: string;
}
