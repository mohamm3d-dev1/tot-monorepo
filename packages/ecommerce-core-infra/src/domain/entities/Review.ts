import { AuditableEntity } from './AuditableEntity';

export type Review = AuditableEntity & {
  id: string;
  userId: string;
  entityId: string;
  entityName: string;
  entityType: string;
  reviewStatus: string;
  reviewStatusId: number;
  title: string;
  review: string;
  rating: number;
  storeId: string;
  userName: string;
  objectType: string;
  objectTypes: string[];
  objectIds: string[];
  storeName: string;
};
