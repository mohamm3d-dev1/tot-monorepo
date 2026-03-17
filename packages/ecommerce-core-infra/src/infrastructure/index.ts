import { Models } from '../domain';
import { RepositoryBaseRegistry } from './RepositoryBaseRegistry';
import { RestAPIModule } from './restAPI';
import { GraphQLModule } from './graphql';
import { RepositoryInstanceType } from './types';

export type { RepositoryInstanceType, RestAPIModule, GraphQLModule } from './types';

export class RepositoryModulesRegistryFactory<
  T extends RepositoryInstanceType,
> extends Models.IRepositoryModulesRegistryFactory {
  createInstance(): T {
    let registry;
    try {
      switch (this._modulesType) {
        case Models.ModulesTypes.Axios:
          registry = RepositoryBaseRegistry.init().register(this._modulesType.toString(), RestAPIModule);
          break;
        case Models.ModulesTypes.Apollo:
          registry = RepositoryBaseRegistry.init().register(this._modulesType.toString(), GraphQLModule);
          break;
        default:
          registry = RepositoryBaseRegistry.init().register(Models.ModulesTypes.Axios.toString(), RestAPIModule);
      }
      return registry.get(this._modulesType.toString()) as T;
    } catch (e) {
      throw new Error('Invalid module setup.');
    }
  }
}
