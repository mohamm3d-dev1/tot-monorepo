import { IAuditableDTO } from './AuditableDTO';

export interface IMenuDTO extends IAuditableDTO {
  name?: string;
  storeId?: string;
  language?: string;
  menuLinks?: Array<IMenuLinkDTO>;
  securityScopes?: Array<string>;
  outerId?: string;
  id: string;
}

interface IMenuLinkDTO extends IAuditableDTO {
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
}
