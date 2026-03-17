import { IRepositories, Models, Entities, Common } from '../../domain';
export class MemberRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IMemberRepository {
  constructor(
    context: IRepositories.IClient,
    storeId?: string,
    catalogId?: string,
    cultureName?: string,
    currencyCode?: string,
    userId?: string,
  ) {
    super(context, storeId, catalogId, cultureName, currencyCode, userId);
  }

  searchMembers = (
    filter: Models.SearchMembersFilterInputs,
  ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.Member>> | undefined>> => {
    return this._context
      .post<Array<Entities.SearchableEntity<Array<Entities.Member>>> | undefined>({
        segmentPath: this.apiEndpoints.members.list,
        data: filter,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'MemberRepository.searchMembers',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Member>> | undefined>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.SearchableEntity<Array<Entities.Member>> | undefined>;
        }
      });
  };

  addMember = (data: Partial<Entities.Member>): Promise<Models.Result<Entities.Member>> => {
    return this._context
      .post<Entities.Member>({
        segmentPath: this.apiEndpoints.members.create,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'MemberRepository.addMember',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Member>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Member>;
        }
      });
  };

  updateMember = (data: Partial<Entities.Member>): Promise<Models.Result<Entities.Member>> => {
    return this._context
      .put<Entities.Member>({
        segmentPath: this.apiEndpoints.members.update,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'MemberRepository.updateMember',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Member>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Member>;
        }
      });
  };

  deleteMember = (id: string): Promise<Models.Result<boolean>> => {
    return this._context
      .delete<boolean>({
        segmentPath: `${this.apiEndpoints.members.delete}${Common.generateQueryString({ ids: id })}`,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'MemberRepository.deleteMember',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: !!result.data,
          } as Models.Result<boolean>;
        }
      });
  };

  getMemberDetails = (id: string): Promise<Models.Result<Entities.Member>> => {
    return this._context
      .get<Entities.Member>({
        segmentPath: this.apiEndpoints.members.details.replace(':id', id),
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'MemberRepository.getMemberDetails',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.Member>;
        } else {
          return {
            data: result.data,
          } as Models.Result<Entities.Member>;
        }
      });
  };
}
