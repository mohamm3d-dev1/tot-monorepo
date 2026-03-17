import { ConditionTree } from "src/domain/entities";
import { IAuditableDTO } from "./AuditableDTO";
import { IDynamicPropertyDTO } from "./DynamicProperty";

interface IContentFolderDTO extends IAuditableDTO {
  path?: string;
  outline?: string;
  parentFolderId?: string;
  parentFolder?: string;
  objectType?: string;
  imageUrl?: string;
  name?: string;
  description?: string;
  id?: string;
}

export interface IContentItemDTO extends IAuditableDTO {
  contentType?: string;
  priority?: 0;
  outline?: string;
  path?: string;
  folderId?: string;
  folder?: IContentFolderDTO;
  objectType?: string;
  dynamicProperties?: Array<IDynamicPropertyDTO>;
  imageUrl?: string;
  name?: string;
  description?: string;
  id?: string;
}

export interface IContentPlaceDTO extends IAuditableDTO {
  folderId?: string;
  folder?: IFolder;
  objectType?: string;
  imageUrl?: string;
  name?: string;
  description?: string;
  id?: string;
}

export interface IFolder extends IAuditableDTO {
  parentFolderId?: string;
  parentFolder?: string;
  imageUrl?: string;
  name?: string;
  description?: string;
  id?: string;
}

export interface IContentPublicationDTO extends IAuditableDTO {
  name?: string;
  description?: string;
  priority?: number;
  isActive?: boolean;
  storeId?: string;
  dynamicExpression?: ConditionTree;
  startDate?: string;
  endDate?: string;
  outerId?: string;
  contentItems?: IContentItemDTO[];
  contentPlaces?: IContentPlaceDTO[];
  id?: string;
}
