import { IServiceFactory } from '../contracts';
import { AccountServices } from './AccountServices';
import { ReportsServices } from './ReportsServices';
import { OrderServices } from './OrderServices';
import { CatalogServices } from './CatalogServices';
import { CategoryServices } from './CategoryServices';
import { PromotionServices } from './PromotionServices';
import { ProductServices } from './ProductServices';
import { CartServices } from './CartServices';
import { CustomerServices } from './CustomerServices';
import { EmployeeServices } from './EmployeeServices';
import { OrganizationServices } from './OrganizationServices';
import { WarehouseServices } from './WarehouseServices';
import { UserServices } from './UserServices';
import { RoleServices } from './RoleServices';
import { PriceServices } from './PriceServices';
import { SettingServices } from './SettingServices';
import { ShippingServices } from './ShippingServices';
import { PaymentServices } from './PaymentServices';
import { StoreServices } from './StoreServices';
import { MemberServices } from './MemberServices';
import { ChangeLogsServices } from './ChangeLogsServices';
import { NotificationsServices } from './NotificationsServices';
import { AssetServices } from './AssetServices';
import { MarketingServices } from './MarketingServices';
import { IntegrationServices } from './IntegrationServices';
import { ListEntryServices } from './ListEntryServices';
import { ReviewServices } from './ReviewServices';
import { ReturnServices } from './ReturnServices';
import { CmsServices } from './CmsServices';
import { DynamicPropertyServices } from './DynamicPropertyServices';
import { AssociationServices } from './AssociationServices';

export class ServiceFactory extends IServiceFactory<ServiceFactory> {
  registerAccountServices(): ServiceFactory {
    this.accountServices = new AccountServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerReportsServices(): ServiceFactory {
    this.reportsServices = new ReportsServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerOrderServices(): ServiceFactory {
    this.orderServices = new OrderServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerCatalogServices(): ServiceFactory {
    this.catalogServices = new CatalogServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerCategoryServices(): ServiceFactory {
    this.categoryServices = new CategoryServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerPromotionServices(): ServiceFactory {
    this.promotionsServices = new PromotionServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerProductServices(): ServiceFactory {
    this.productServices = new ProductServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerAssociationServices(): ServiceFactory {
    this.associationServices = new AssociationServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerCartServices(): ServiceFactory {
    this.cartServices = new CartServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerCustomerServices(): ServiceFactory {
    this.customerServices = new CustomerServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerEmployeeServices(): ServiceFactory {
    this.employeeServices = new EmployeeServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerOrganizationServices(): ServiceFactory {
    this.organizationServices = new OrganizationServices(
      this._configurations,
      this._repositories,
      this._clientInstance,
    );
    return this;
  }

  registerWarehouseServices(): ServiceFactory {
    this.warehouseServices = new WarehouseServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerUserServices(): ServiceFactory {
    this.userServices = new UserServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerRoleServices(): ServiceFactory {
    this.roleServices = new RoleServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerPriceServices(): ServiceFactory {
    this.priceServices = new PriceServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerSettingServices(): ServiceFactory {
    this.settingServices = new SettingServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerShippingServices(): ServiceFactory {
    this.shippingServices = new ShippingServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerPaymentServices(): ServiceFactory {
    this.paymentServices = new PaymentServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }
  registerStoreServices(): ServiceFactory {
    this.storeServices = new StoreServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerMemberServices(): ServiceFactory {
    this.memberService = new MemberServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerChangeLogsServices(): ServiceFactory {
    this.changeLogsService = new ChangeLogsServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerNotificationCenterServices(): ServiceFactory {
    this.notificationCenterService = new NotificationsServices(
      this._configurations,
      this._repositories,
      this._clientInstance,
    );
    return this;
  }

  registerAssetServices(): ServiceFactory {
    this.assetService = new AssetServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerMarketingServices(): ServiceFactory {
    this.marketingService = new MarketingServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }

  registerIntegrationServices(): ServiceFactory {
    this.IntegrationService = new IntegrationServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }
  registerListEntryServices(): ServiceFactory {
    this.ListEntryService = new ListEntryServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }
  registerReviewServices(): ServiceFactory {
    this.reviewService = new ReviewServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }
  registerReturnServices(): ServiceFactory {
    this.returnService = new ReturnServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }
  registerCmsServices(): ServiceFactory {
    this.cmsService = new CmsServices(this._configurations, this._repositories, this._clientInstance);
    return this;
  }
  registerDynamicPropertyServices(): ServiceFactory {
    this.dynamicPropertyServices = new DynamicPropertyServices(
      this._configurations,
      this._repositories,
      this._clientInstance,
    );
    return this;
  }
}
