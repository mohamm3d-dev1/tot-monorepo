import { IAuditableDTO } from './AuditableDTO';

export interface IOperationLogDTO extends IAuditableDTO {
  /**
   *
   * @type {string}
   * @memberof OperationLog
   */
  objectType?: string;
  /**
   *
   * @type {string}
   * @memberof OperationLog
   */
  objectId?: string;
  /**
   *
   * @type {'Detached' | 'Unchanged' | 'Added' | 'Deleted' | 'Modified'}
   * @memberof OperationLog
   */
  operationType?: 'Detached' | 'Unchanged' | 'Added' | 'Deleted' | 'Modified';
  /**
   *
   * @type {string}
   * @memberof OperationLog
   */
  detail?: string;
  /**
   *
   * @type {string}
   * @memberof OperationLog
   */
  id?: string;
}
