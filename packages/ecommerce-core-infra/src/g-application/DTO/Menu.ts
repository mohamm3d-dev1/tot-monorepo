export interface IMenuLinkListType {
  items?: Array<IMenuLinkType>;
  /** Menu name */
  name?: string;
  /** Menu outer ID */
  outerId?: string;
}

export interface IMenuLinkType {
  /** Menu item object ID */
  associatedObjectId?: string;
  /** Menu item object name */
  associatedObjectName?: string;
  /** Menu item type name */
  associatedObjectType?: string;
  childItems?: Array<IMenuLinkType>;
  /** Menu item outerID */
  outerId?: string;
  /** Menu item priority */
  priority?: Number;
  /** Menu item title */
  title?: string;
  /** Menu item url */
  url?: string;
}
