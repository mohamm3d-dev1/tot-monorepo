import { Common, Entities, IRepositories, Models } from "../../domain";

export class AssociationRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IAssociationRepository {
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

  searchProductAssociations = (
      filter: Models.SearchProductAssociationsFilterInputs,
    ): Promise<Models.Result<Entities.SearchableEntity<Array<Entities.ProductAssociation>> | undefined>> => {
      return this._context
        .post<Array<Entities.SearchableEntity<Array<Entities.ProductAssociation>>> | undefined>({
          segmentPath: this.apiEndpoints.association.list,
          data: filter,
        })
        .then(result => {
          if (result.error) {
            return {
              error: {
                code: 'AssociationRepository.searchProductAssociation',
                message: result.error?.message,
                trace: [result.error],
              },
            } as Models.Result<Entities.SearchableEntity<Array<Entities.ProductAssociation>> | undefined>;
          } else {
            return {
              data: result.data,
            } as Models.Result<Entities.SearchableEntity<Array<Entities.ProductAssociation>> | undefined>;
          }
        });
    };

    addAssociation = (data: Partial<Entities.ProductAssociation>): Promise<Models.Result<boolean>> => {
    return this._context
      .post<Entities.ProductAssociation | undefined>({
        segmentPath: this.apiEndpoints.association.create,
        data: data,
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'AssociationRepository.addAssociation',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<boolean>;
        } else {
          return {
            data: result.status === 200 ? true : false,
          } as Models.Result<boolean>;
        }
      });
  };

    deleteAssociation = (id: string): Promise<Models.Result<boolean>> => {
      return this._context
        .delete<any>({
          segmentPath: `${this.apiEndpoints.association.delete}${Common.generateQueryString({ ids: id })}`,
        })
        .then(result => {
          if (result.error) {
            return {
              error: {
                code: 'AssociationRepository.deleteAssociation',
                message: result.error?.message,
                trace: [result.error],
              },
            } as Models.Result<boolean>;
          } else {
            return {
              data: result.status === 200 ? true : false,
            } as Models.Result<boolean>;
          }
        });
    };
  

}