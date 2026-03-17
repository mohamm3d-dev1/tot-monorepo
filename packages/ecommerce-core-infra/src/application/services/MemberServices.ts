import _ from 'lodash';

import { Entities } from '../../domain';

import { IMemberService } from '../contracts';
import { Utils } from '../common';
import { Contracts, DTO } from '../types';
import { SearchMemberFilterInputs } from '../models';

export class MemberServices extends IMemberService {
  protected setContext() {
    this._context = new this._repos.MemberRepository(
      this._client,
      this._configurations.selectedStoreId,
      this._configurations.selectedCatalogId,
      Utils.convertEnumToStr(this._configurations.defaultCultureName),
      Utils.convertEnumToStr(this._configurations.defaultCurrency),
      this._configurations.user?.id,
    );
  }
  searchMembers(
    filter: SearchMemberFilterInputs,
  ): Promise<Contracts.Result<DTO.ISearchableDTO<Array<DTO.IMemberDTO>> | undefined>> {
    return this._context.searchMembers({ ...filter }).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'MemberServices.searchMembers',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IMemberDTO>> | undefined>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.ISearchableDTO<Array<DTO.IMemberDTO>> | undefined>;
      }
    });
  }

  addMember(data: Partial<DTO.IMemberDTO>): Promise<Contracts.Result<DTO.IMemberDTO>> {
    return this._context.addMember(data as Partial<Entities.Member>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'MemberServices.addMember',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IMemberDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IMemberDTO>;
      }
    });
  }

  updateMember(data: Partial<DTO.IMemberDTO>): Promise<Contracts.Result<DTO.IMemberDTO>> {
    return this._context.updateMember(data as Partial<Entities.Member>).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'MemberServices.updateMember',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IMemberDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IMemberDTO>;
      }
    });
  }

  deleteMember(id: string): Promise<Contracts.Result<boolean>> {
    return this._context.deleteMember(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'MemberServices.deleteMember',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<boolean>;
      } else {
        return { data: result.data } as Contracts.Result<boolean>;
      }
    });
  }

  getMemberDetails(id: string): Promise<Contracts.Result<DTO.IMemberDTO>> {
    return this._context.getMemberDetails(id).then(result => {
      if (result.error) {
        return {
          error: {
            code: 'MemberServices.getMemberDetails',
            message: result.error?.message,
            trace: [result.error],
          },
        } as Contracts.Result<DTO.IMemberDTO>;
      } else {
        return { data: result.data } as Contracts.Result<DTO.IMemberDTO>;
      }
    });
  }
}
