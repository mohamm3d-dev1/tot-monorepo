export interface ICommonOperationDTO {
  /**
   *
   * @type {string}
   * @memberof ICommonOperationDTO
   */
  operationType?: string;
  /**
   *
   * @type {string}
   * @memberof ICommonOperationDTO
   */
  number?: string;
  /**
   *
   * @type {boolean}
   * @memberof ICommonOperationDTO
   */
  isApproved?: boolean;
  /**
   *
   * @type {string}
   * @memberof ICommonOperationDTO
   */
  status?: string;
  /**
   *
   * @type {string}
   * @memberof ICommonOperationDTO
   */
  comment?: string;
  /**
   *
   * @type {string}
   * @memberof ICommonOperationDTO
   */
  currency?: string;
  /**
   *
   * @type {string}
   * @memberof ICommonOperationDTO
   */
  parentOperationId?: string;
  /**
   *
   * @type {Array<ICommonOperationDTO>}
   * @memberof ICommonOperationDTO
   */
  childrenOperations?: Array<ICommonOperationDTO>;
  /**
   *
   * @type {string}
   * @memberof ICommonOperationDTO
   */
  id?: string;
}
