import { IRepositories, Models, Entities } from '../../../g-domain';
import { GET_DYNAMIC_CONTENT } from './documents';
export class DynamicContentRepository
  extends IRepositories.IEntityBaseRepository
  implements IRepositories.IDynamicContentRepository
{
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
  getDynamicContent(
    placeholderName?: string,
    categoryId?: string,
    productId?: string,
  ): Promise<Models.Result<Entities.EvaluateDynamicContentResultType>> {
    return this._context
      .get<Required<Pick<Entities.Query, 'evaluateDynamicContent'>>, Entities.QueryEvaluateDynamicContentArgs>({
        query: GET_DYNAMIC_CONTENT,
        variables: {
          storeId: this.storeId,
          cultureName: this.cultureName,
          placeName: placeholderName,
          categoryId,
          productId,
        },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'DynamicContentRepository.getDynamicContent',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Entities.EvaluateDynamicContentResultType>;
        } else {
          return {
            data: result.data?.evaluateDynamicContent,
          } as Models.Result<Entities.EvaluateDynamicContentResultType>;
        }
      });
  }
}
