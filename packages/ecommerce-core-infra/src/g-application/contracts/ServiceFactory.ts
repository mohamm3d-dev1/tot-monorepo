import {
  RepositoryModulesRegistryFactory,
  RepositoryInstanceType,
  GraphQLModule,
} from "../../infrastructure";
import { IConfiguration } from "./Configuration";
import { Models, IRepositories } from "../../g-domain";
import { ClientTypes } from "../models";
import {
  IProductService,
  ISEOService,
  IAccountService,
  IFulfillmentCenterService,
  ICartService,
  ICheckoutService,
  IOrderService,
  IPaymentService,
  IIntegrationServiceService,
  ICouponService,
  IStoreService,
  IMenuService,
  ICategoryService,
  IDynamicContentService,
  IPromotionService,
} from ".";

export abstract class IServiceFactory<T> {
  protected _repositories: GraphQLModule;
  protected readonly _configurations: IConfiguration;
  protected readonly _clientInstance: IRepositories.IClient;
  protected seoServices: ISEOService | null = null;

  productServices: IProductService | null = null;
  accountServices: IAccountService | null = null;
  fulfillmentCenterServices: IFulfillmentCenterService | null = null;
  cartServices: ICartService | null = null;
  checkoutServices: ICheckoutService | null = null;
  orderServices: IOrderService | null = null;
  paymentServices: IPaymentService | null = null;
  integrationServices: IIntegrationServiceService | null = null;
  couponService: ICouponService | null = null;
  storeService: IStoreService | null = null;
  menuService: IMenuService | null = null;
  categoryService: ICategoryService | null = null;
  dynamicContentServices: IDynamicContentService | null = null;
  promotionService: IPromotionService | null = null;

  constructor(configuration: IConfiguration) {
    this._configurations = configuration;
    this._repositories =
      this.loadRepositoryModule<GraphQLModule>(configuration);
    this._clientInstance = new this._repositories.Client(
      configuration.basePath,
      configuration.accessToken
    );
  }

  private loadRepositoryModule<T extends RepositoryInstanceType>(
    configuration: IConfiguration
  ): T {
    switch (configuration.client.toString()) {
      case ClientTypes.GraphQL.toString():
        return new RepositoryModulesRegistryFactory(
          Models.ModulesTypes.Apollo
        ).createInstance() as T;
      case ClientTypes.RestAPI.toString():
        return new RepositoryModulesRegistryFactory(
          Models.ModulesTypes.Axios
        ).createInstance() as T;
      default:
        return new RepositoryModulesRegistryFactory(
          Models.ModulesTypes.Apollo
        ).createInstance() as T;
    }
  }

  abstract registerProductServices(): T;
  abstract registerAccountServices(): T;
  abstract registerFulfillmentCenterServices(): T;
  abstract registerCartServices(): T;
  abstract registerPaymentServices(): T;
  abstract registerIntegrationServices(): T;
  abstract registerCouponServices(): T;
  abstract registerStoreServices(): T;
  abstract registerMenuServices(): T;
  abstract registerCategoryServices(): T;
  abstract registerDynamicContentServices(): T;
  abstract registerOrderServices(): T;
  abstract registerPromotionServices(): T;
}
