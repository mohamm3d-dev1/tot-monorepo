import { AuditableEntity } from './AuditableEntity';

export type AssetFolder = AuditableEntity & {
  parentUrl?: string;
  type?: string;
  name?: string;
  url?: string;
  relativeUrl?: string;
  id?: string;
};
