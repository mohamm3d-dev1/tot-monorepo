export type IConditionTreeDTO = { [k: string]: any } & {
  /**
   *
   * @type {boolean}
   * @memberof ConditionTree
   */
  all?: boolean;
  /**
   *
   * @type {boolean}
   * @memberof ConditionTree
   */
  not?: boolean;
  /**
   *
   * @type {string}
   * @memberof ConditionTree
   */
  id?: string;
  /**
   *
   * @type {Array<ConditionTree>}
   * @memberof ConditionTree
   */
  availableChildren?: Array<IConditionTreeDTO>;
  /**
   *
   * @type {Array<ConditionTree>}
   * @memberof ConditionTree
   */
  children?: Array<IConditionTreeDTO>;
};
