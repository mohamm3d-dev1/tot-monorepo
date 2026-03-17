import { AuditableEntity } from './AuditableEntity';
import { ConditionTree } from './ConditionTree';

export type CustomerSegments = AuditableEntity & {
  name?: string;
  description?: string;
  isActive?: boolean;
  userGroup?: string;
  storeIds: Array<string>;
  id?: string;
  startDate?: Date;
  endDate?: Date;
  expressionTree?: ConditionTree;
};
