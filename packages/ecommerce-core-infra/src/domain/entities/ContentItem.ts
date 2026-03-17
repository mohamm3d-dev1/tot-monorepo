import { AuditableEntity } from "./AuditableEntity";
import { ConditionTree } from "./ConditionTree";
import { DynamicProperty } from "./DynamicProperty";

type ContentFolder = AuditableEntity & {
  path?: string;
  outline?: string;
  parentFolderId?: string;
  parentFolder?: string;
  objectType?: string;
  imageUrl?: string;
  name?: string;
  description?: string;
  id?: string;
};

export type ContentItem = AuditableEntity & {
  contentType?: string;
  priority?: 0;
  outline?: string;
  path?: string;
  folderId?: string;
  folder?: ContentFolder;
  objectType?: string;
  dynamicProperties?: Array<DynamicProperty>;
  imageUrl?: string;
  name?: string;
  description?: string;
  id?: string;
};

export type ContentPlace = AuditableEntity & {
  folderId?: string;
  folder?: Folder;
  objectType?: string;
  imageUrl?: string;
  name?: string;
  description?: string;
  id?: string;
};

export type Folder = {
  parentFolderId?: string;
  parentFolder?: string;
  imageUrl?: string;
  name?: string;
  description?: string;
  id?: string;
};

export type ContentPublication = AuditableEntity & {
  name?: string;
  description?: string;
  priority?: number;
  isActive?: boolean;
  storeId?: string;
  dynamicExpression?: ConditionTree;
  startDate?: string;
  endDate?: string;
  outerId?: string;
  contentItems?: ContentItem[];
  contentPlaces?: ContentPlace[];
  id?: string;
};
