import { IAuditableDTO } from './AuditableDTO';
import { IConditionTreeDTO } from './ConditionTree';

export interface ICustomerSegmentDTO extends IAuditableDTO {
  name?: string;
  description?: string;
  isActive?: boolean;
  userGroup?: string;
  storeIds: Array<string>;
  id: string;
  startDate: Date;
  endDate: Date;
  expressionTree?: IConditionTreeDTO;
}
