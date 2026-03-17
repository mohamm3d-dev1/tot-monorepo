import { IRepositories, Models } from '../../domain';
export class AccountRepository extends IRepositories.IEntityBaseRepository implements IRepositories.IAccountRepository {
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
  getToken = (
    username: string,
    password: string,
    grantType: 'password' = 'password',
    scope: Array<'offline_access' | 'openid' | 'profile' | 'roles' | 'email'> = [
      'offline_access',
      'openid',
      'profile',
      'roles',
      'email',
    ],
  ): Promise<Models.Result<Models.ConnectToken>> => {
    return this._context
      .post<any>({
        segmentPath: this.apiEndpoints.auth.authorize,
        data: {
          grant_type: grantType,
          scope: scope.join(' '),
          username,
          password,
        },
        config: { headers: { 'content-type': 'application/x-www-form-urlencoded' } },
      })
      .then(result => {
        if (result.error) {
          return {
            error: {
              code: 'AccountRepository.getToken',
              message: result.error?.message,
              trace: [result.error],
            },
          } as Models.Result<Models.ConnectToken>;
        } else {
          return {
            data: {
              accessToken: result.data.access_token,
              refreshToken: result.data.refresh_token,
              idToken: result.data.id_token,
              tokenType: result.data.token_type,
              expiresIn: result.data.expires_in,
            },
          } as Models.Result<Models.ConnectToken>;
        }
      });
  };
}
