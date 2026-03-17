import { AuditableEntity } from './AuditableEntity';

export type Menu = AuditableEntity & {
  name?: string;
  storeId?: string;
  language?: string;
  menuLinks?: Array<MenuLink>;
  securityScopes?: Array<string>;
  outerId?: string;
  id: string;
};

type MenuLink = AuditableEntity & {
  title?: string;
  url?: string;
  priority?: number;
  menuLinkListId?: string;
  associatedObjectId?: string;
  associatedObjectName?: string;
  associatedObjectType?: string;
  securityScopes?: Array<string>;
  outerId?: string;
  id: string;
};
