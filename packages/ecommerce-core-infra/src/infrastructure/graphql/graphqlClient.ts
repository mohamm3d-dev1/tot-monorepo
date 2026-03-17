import {
  ApolloCache,
  ApolloClient,
  DefaultContext,
  InMemoryCache,
  ErrorLike,
  OperationVariables,
  HttpLink,
} from "@apollo/client";
import { SetContextLink } from "@apollo/client/link/context";
import {
  CombinedGraphQLErrors,
  CombinedProtocolErrors,
  LocalStateError,
  ServerError,
  ServerParseError,
  UnconventionalError,
} from "@apollo/client/errors";

import { IRepositories, Models } from "../../g-domain";
import { Utils } from "./common";
import { AxiosInstance } from "axios";
import { RestClient } from "./restClient";

export class GraphQLClient extends IRepositories.IClient<
    ApolloClient
> {
  readonly _context: ApolloClient;
  public readonly _restContext: IRepositories.IClient<AxiosInstance>;

  constructor(uri: string, token?: string) {
    super(uri, token);

    const graphqlAPIBase = new URL("graphql", uri).toString();
    this._context = token
      ? this.setupBearerClient(graphqlAPIBase, token)
      : this.setupPublicClient(graphqlAPIBase);
    this._restContext = new RestClient(new URL(uri).origin);
  }

  setupBearerClient = (uri: string, token?: string) => {
    const httpLink = new HttpLink({
      uri,
    });

    const authLink = new SetContextLink(({ headers }, _) => {
      // return the headers to the context so httpLink can read them
      return {
        headers: {
          ...headers,
          authorization: `Bearer ${token}`,
        },
      };
    });

    return new ApolloClient({
      link: authLink.concat(httpLink),
      cache: new InMemoryCache(),
    });
  };

  setupPublicClient = (uri: string) => {
    const httpLink = new HttpLink({
      uri,
    });
    return new ApolloClient({
      link: httpLink,
      cache: new InMemoryCache(),
    });
  };

  get<T = any, TVariables extends OperationVariables = OperationVariables>(
    options: ApolloClient.QueryOptions<T,TVariables>
  ): Promise<Models.Result<T>> {
    return this._context
      .query<T, TVariables>(options as ApolloClient.QueryOptions<T,TVariables>)
      .then(
        (response) => {
          return { data: response.data } as Models.Result<T>;
        },
        (error: ErrorLike) => {
          return {
            error: {
              code: "GRAPHQL_ERROR_QUERY",
              message: "Cannot query",
              trace: this.transformApolloErrorToRepoError(error),
            },
          } as Models.Result<T>;
        }
      )
      .catch((exc) => {
        return {
          error: {
            code: "GRAPHQL_ERROR_QUERY",
            message: "Cannot query",
            trace: [{ code: "GRAPHQL_ERROR_EXCEPTION", message: exc }],
          },
        } as Models.Result<T>;
      });
  }

  post<
    T = any,
    TVariables extends OperationVariables = OperationVariables,
    TContext extends Record<string, any> = DefaultContext,
    TCache extends ApolloCache=ApolloCache,
  >(
    options: ApolloClient.MutateOptions<T, TVariables,TCache>
  ): Promise<Models.Result<T>> {
    return this._context
      .mutate<T, TVariables, TCache>(options)
      .then(
        (response) => {
          return { data: response.data } as Models.Result<T>;
        },
        (error: ErrorLike) => {
          return {
            error: {
              code: "GRAPHQL_ERROR_MUTATE",
              message: "Cannot mutate",
              trace: this.transformApolloErrorToRepoError(error),
            },
          } as Models.Result<T>;
        }
      )
      .catch((exc) => {
        return {
          error: {
            code: "GRAPHQL_ERROR_MUTATE",
            message: "Cannot mutate",
            trace: [{ code: "GRAPHQL_ERROR_EXCEPTION", message: exc }],
          },
        } as Models.Result<T>;
      });
  }

  private transformApolloErrorToRepoError(
    options: any
  ): Array<Models.IRepoError> {
    /*
In Apollo Client, network errors are represented by these error types:

CombinedProtocolErrors - Represents fatal transport-level errors that occur during multipart HTTP subscription execution.

ServerError - Occurs when the server responds with a non-200 HTTP status code

ServerParseError - Occurs when the server response cannot be parsed as valid JSON

LocalStateError - Represents errors in local state configuration or execution

UnconventionalError - Wraps non-standard errors (e.g., thrown symbols or objects) to ensure consistent error handling    
*/
    const repoErrors: Array<Models.IRepoError> = [];

    if (ServerError.is(options)) {
      const networkError: Models.IRepoError = {
        code: "GRAPHQL_ERROR_NETWORK",
        message: (options as ServerError).message || "Network error occurred",
      };
      repoErrors.push(networkError);
    }

    if (CombinedGraphQLErrors.is(options)) {
      (options as CombinedGraphQLErrors).errors.forEach((error) => {
        const repoError: Models.IRepoError = {
          code: "GRAPHQL_ERROR",
          message: error.message || "GraphQL error occurred",
        };
        repoError.trace = [];

        if (error.extensions && error.extensions.code) {
          const exception: Models.IRepoError = {
            code:
              Utils.getType(error.extensions.code) === "string"
                ? (error.extensions.code as string)
                : "GRAPHQL_ERROR_EXT",
            message: "Unknown exception occurred",
            exception: error.extensions,
          };
          repoError.trace.push(exception);
        }

        if (error.locations) {
          const exception: Models.IRepoError = {
            code: "GRAPHQL_ERROR_LOCATION",
            message: "Unknown exception occurred",
            exception: error.locations,
          };
          repoError.trace.push(exception);
        }

        if (error.path) {
          const exception: Models.IRepoError = {
            code: "GRAPHQL_ERROR_PATH",
            message: "Unknown exception occurred",
            exception: error.path,
          };
          repoError.trace.push(exception);
        }

        repoErrors.push(repoError);
      });
    }

    return repoErrors;
  }
}
