export type PermissionScope = {
  /**
   *
   * @type {string}
   * @memberof PermissionScope
   */
  type?: string;
  /**
   *
   * @type {string}
   * @memberof PermissionScope
   */
  label?: string;
  /**
   *
   * @type {string}
   * @memberof PermissionScope
   */
  scope?: string;
};

export type Permission = {
  /**
   *
   * @type {string}
   * @memberof Permission
   * @deprecated
   */
  id?: string;
  /**
   *
   * @type {string}
   * @memberof Permission
   */
  name?: string;
  /**
   *
   * @type {string}
   * @memberof Permission
   */
  moduleId?: string;
  /**
   *
   * @type {string}
   * @memberof Permission
   */
  groupName?: string;
  /**
   *
   * @type {Array<PermissionScope>}
   * @memberof Permission
   */
  assignedScopes?: Array<PermissionScope>;
  /**
   *
   * @type {Array<PermissionScope>}
   * @memberof Permission
   */
  availableScopes?: Array<PermissionScope>;
};
