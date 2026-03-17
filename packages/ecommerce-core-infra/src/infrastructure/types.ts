import { RestAPIModule } from './restAPI';
import { GraphQLModule } from './graphql';

export type RepositoryInstanceType = typeof RestAPIModule | typeof GraphQLModule;
export type RestAPIModule=typeof RestAPIModule ;
export type GraphQLModule = typeof GraphQLModule;