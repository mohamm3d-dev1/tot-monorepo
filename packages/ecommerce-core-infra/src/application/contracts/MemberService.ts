import { IRepositories } from '../../domain';
import { IBaseService } from '.';
import { Result } from './Result';
import { DTO, Models } from '../types';

export abstract class IMemberService extends IBaseService<IRepositories.IMemberRepository> {
  abstract searchMembers(
    filter: Models.SearchMemberFilterInputs,
  ): Promise<Result<DTO.ISearchableDTO<Array<DTO.IMemberDTO>> | undefined>>;

  abstract addMember(data: Partial<DTO.IMemberDTO>): Promise<Result<DTO.IMemberDTO>>;

  abstract updateMember(data: Partial<DTO.IMemberDTO>): Promise<Result<DTO.IMemberDTO>>;

  abstract deleteMember(id: string): Promise<Result<boolean>>;

  abstract getMemberDetails(id: string): Promise<Result<DTO.IMemberDTO>>;
}
