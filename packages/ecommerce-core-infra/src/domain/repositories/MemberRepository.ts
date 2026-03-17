import { Member, SearchableEntity } from '../entities';
import { Result, SearchMembersFilterInputs } from '../models';
import { IEntityBaseRepository } from './EntityBaseRepository';

export interface IMemberRepository extends IEntityBaseRepository {
  searchMembers: (filter: SearchMembersFilterInputs) => Promise<Result<SearchableEntity<Array<Member>> | undefined>>;

  addMember: (data: Partial<Member>) => Promise<Result<Member>>;

  updateMember: (data: Partial<Member>) => Promise<Result<Member>>;

  deleteMember: (id: string) => Promise<Result<boolean>>;

  getMemberDetails: (id: string) => Promise<Result<Member>>;
}
