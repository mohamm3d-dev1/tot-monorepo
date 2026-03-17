import { IAuditableDTO } from './AuditableDTO';

export interface IReviewDTO extends IAuditableDTO {
  id: string;
  entityId: string;
  userId: string;
  entityName: string;
  entityType: string;
  storeId: string;
  objectType: string;
  objectTypes: string[];
  objectIds: string[];
  reviewStatus: string;
  reviewStatusId: number;
  title: string;
  review: string;
  rating: number;
  userName: string;
  storeName: string;
}
