import { IAuditableDTO } from './AuditableDTO';

export interface IAssetFolderDTO extends IAuditableDTO {
  parentUrl?: string;
  type?: string;
  name?: string;
  url?: string;
  relativeUrl?: string;
  id?: string;
}
