import { RepositoryModulesRegistryFactory, RepositoryInstanceType, RestAPIModule } from '../../infrastructure';
import { IConfiguration } from './Configuration';
import { Models, IRepositories } from '../../domain';
import { ClientTypes } from '../models';
import {
  IAccountService,
  IReportsService,
  IOrderService,
  ICatalogService,
  ICategoryService,
  IPromotionService,
  IProductService,
  ICartService,
  ICustomerService,
  IEmployeeService,
  IOrganizationService,
  IWarehouseService,
  IUserService,
  IRoleService,
  IPriceService,
  ISettingService,
  IPaymentService,
  IShippingService,
  IStoreService,
  IMemberService,
  IChangeLogsService,
  INotificationsService,
  IAssetService,
  IMarketingService,
  IIntegrationService,
  IListEntryService,
  IReviewService,
  IReturnService,
  ICmsService,
  IDynamicPropertyServices,
  IAssociationService,
} from '.';

export abstract class         IServiceFactory<T> {
  protected _repositories: RestAPIModule;
  protected readonly _configurations: IConfiguration;
  protected readonly _clientInstance: IRepositories.IClient;

  accountServices: IAccountService | null = null;
  reportsServices: IReportsService | null = null;
  orderServices: IOrderService | null = null;
  catalogServices: ICatalogService | null = null;
  categoryServices: ICategoryService | null = null;
  promotionsServices: IPromotionService | null = null;
  productServices: IProductService | null = null;
  cartServices: ICartService | null = null;
  customerServices: ICustomerService | null = null;
  employeeServices: IEmployeeService | null = null;
  organizationServices: IOrganizationService | null = null;
  warehouseServices: IWarehouseService | null = null;
  userServices: IUserService | null = null;
  roleServices: IRoleService | null = null;
  priceServices: IPriceService | null = null;
  settingServices: ISettingService | null = null;
  paymentServices: IPaymentService | null = null;
  shippingServices: IShippingService | null = null;
  storeServices: IStoreService | null = null;
  memberService: IMemberService | null = null;
  changeLogsService: IChangeLogsService | null = null;
  notificationCenterService: INotificationsService | null = null;
  assetService: IAssetService | null = null;
  marketingService: IMarketingService | null = null;
  IntegrationService: IIntegrationService | null = null;
  ListEntryService: IListEntryService | null = null;
  reviewService: IReviewService | null = null;
  returnService: IReturnService | null = null;
  cmsService: ICmsService | null = null;
  dynamicPropertyServices: IDynamicPropertyServices | null = null;
  associationServices: IAssociationService | null = null;

  constructor(configuration: IConfiguration) {
    this._configurations = configuration;
    this._repositories = this.loadRepositoryModule<RestAPIModule>(configuration);
    this._clientInstance = new this._repositories.Client(configuration.basePath, configuration.accessToken);
  }

  private loadRepositoryModule<T extends RepositoryInstanceType>(configuration: IConfiguration): T {
    switch (configuration.client.toString()) {
      case ClientTypes.GraphQL.toString():
        return new RepositoryModulesRegistryFactory(Models.ModulesTypes.Apollo).createInstance() as T;
      case ClientTypes.RestAPI.toString():
        return new RepositoryModulesRegistryFactory(Models.ModulesTypes.Axios).createInstance() as T;
      default:
        return new RepositoryModulesRegistryFactory(Models.ModulesTypes.Apollo).createInstance() as T;
    }
  }

  abstract registerAccountServices(): T;
  abstract registerReportsServices(): T;
  abstract registerOrderServices(): T;
  abstract registerCatalogServices(): T;
  abstract registerCategoryServices(): T;
  abstract registerPromotionServices(): T;
  abstract registerProductServices(): T;
  abstract registerCartServices(): T;
  abstract registerCustomerServices(): T;
  abstract registerEmployeeServices(): T;
  abstract registerOrganizationServices(): T;
  abstract registerWarehouseServices(): T;
  abstract registerRoleServices(): T;
  abstract registerUserServices(): T;
  abstract registerPriceServices(): T;
  abstract registerSettingServices(): T;
  abstract registerShippingServices(): T;
  abstract registerPaymentServices(): T;
  abstract registerStoreServices(): T;
  abstract registerMemberServices(): T;
  abstract registerChangeLogsServices(): T;
  abstract registerNotificationCenterServices(): T;
  abstract registerAssetServices(): T;
  abstract registerMarketingServices(): T;
  abstract registerIntegrationServices(): T;
  abstract registerListEntryServices(): T;
  abstract registerReviewServices(): T;
  abstract registerReturnServices(): T;
  abstract registerCmsServices(): T;
  abstract registerDynamicPropertyServices(): T;
  abstract registerAssociationServices(): T;
}
