export interface IPermissionScopeDTO {
  /**
   *
   * @type {string}
   * @memberof IPermissionScopeDTO
   */
  type?: string;
  /**
   *
   * @type {string}
   * @memberof IPermissionScopeDTO
   */
  label?: string;
  /**
   *
   * @type {string}
   * @memberof IPermissionScopeDTO
   */
  scope?: string;
}

export interface IPermissionDTO {
  /**
   *
   * @type {string}
   * @memberof IPermissionDTO
   * @deprecated
   */
  id?: string;
  /**
   *
   * @type {string}
   * @memberof IPermissionDTO
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof IPermissionDTO
   */
  moduleId?: string;
  /**
   *
   * @type {string}
   * @memberof IPermissionDTO
   */
  groupName?: string;
  /**
   *
   * @type {Array<IPermissionScopeDTO>}
   * @memberof IPermissionDTO
   */
  assignedScopes?: Array<IPermissionScopeDTO>;
  /**
   *
   * @type {Array<IPermissionScopeDTO>}
   * @memberof IPermissionDTO
   */
  availableScopes?: Array<IPermissionScopeDTO>;
}
