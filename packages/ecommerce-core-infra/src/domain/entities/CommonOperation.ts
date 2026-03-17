export type CommonOperation = {
  /**
   *
   * @type {string}
   * @memberof CommonOperation
   */
  operationType?: string;
  /**
   *
   * @type {string}
   * @memberof CommonOperation
   */
  number?: string;
  /**
   *
   * @type {boolean}
   * @memberof CommonOperation
   */
  isApproved?: boolean;
  /**
   *
   * @type {string}
   * @memberof CommonOperation
   */
  status?: string;
  /**
   *
   * @type {string}
   * @memberof CommonOperation
   */
  comment?: string;
  /**
   *
   * @type {string}
   * @memberof CommonOperation
   */
  currency?: string;
  /**
   *
   * @type {string}
   * @memberof CommonOperation
   */
  parentOperationId?: string;
  /**
   *
   * @type {Array<Operation>}
   * @memberof CommonOperation
   */
  childrenOperations?: Array<CommonOperation>;
  /**
   *
   * @type {string}
   * @memberof CommonOperation
   */
  id?: string;
};
