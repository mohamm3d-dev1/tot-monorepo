import { IAuditableDTO } from './AuditableDTO';

export interface IVideoDTO extends IAuditableDTO {
  name?: string;
  description?: string;
  sortOrder?: number;
  uploadDate?: string;
  thumbnailUrl?: string;
  contentUrl: string;
  embedUrl?: string;
  duration?: string;
  languageCode: string;
  ownerId: string;
  ownerType: string;
  id?: string;
}
