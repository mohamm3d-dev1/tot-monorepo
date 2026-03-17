import { AccountRepository } from './accountRepository';
import { ReportsRepository } from './reportsRepository';
import { RestApiClient } from './axiosClient';
import { OrderRepository } from './orderRepository';
import { CatalogRepository } from './catalogRepository';
import { CategoryRepository } from './categoryRepository';
import { PromotionRepository } from './promotionRepository';
import { ProductRepository } from './productRepository';
import { CartRepository } from './cartRepository';
import { CustomerRepository } from './customerRepository';
import { CustomerSegmentsRepository } from './customerSegmentsRepository';
import { EmployeeRepository } from './employeeRepository';
import { OrganizationRepository } from './organizationRepository';
import { WarehouseRepository } from './warehouseRepository';
import { UserRepository } from './userRepository';
import { ReviewRepository } from './reviewRepository';
import { RoleRepository } from './roleRepository';
import { PriceRepository } from './priceRepository';
import { SettingRepository } from './settingRepository';
import { ShippingRepository } from './shippingRepository';
import { PaymentRepository } from './paymentRepository';
import { StoreRepository } from './storeRepository';
import { MemberRepository } from './memberRepository';
import { ChangeLogRepository } from './changeLogRepository';
import { NotificationsRepository } from './notificationsRepository';
import { AssetRepository } from './assetRepository';
import { IntegrationRepository } from './integrationRepository';
import { ListEntryRepository } from './listEntryRepository';
import { ReturnRepository } from './returnRepository';
import { CmsRepository } from './cmsRepository';
import { DynamicPropertyRepository } from './dynamicPropertyRepository';
import { AssociationRepository } from './associationRepository';

export const RestAPIModule = {
  Client: RestApiClient,
  AccountRepository: AccountRepository,
  ReportsRepository: ReportsRepository,
  OrderRepository: OrderRepository,
  CatalogRepository: CatalogRepository,
  CategoryRepository: CategoryRepository,
  PromotionRepository: PromotionRepository,
  ProductRepository: ProductRepository,
  CartRepository: CartRepository,
  CustomerRepository: CustomerRepository,
  EmployeeRepository: EmployeeRepository,
  OrganizationRepository: OrganizationRepository,
  WarehouseRepository: WarehouseRepository,
  UserRepository: UserRepository,
  RoleRepository: RoleRepository,
  PriceRepository: PriceRepository,
  SettingRepository: SettingRepository,
  ShippingRepository: ShippingRepository,
  PaymentRepository: PaymentRepository,
  StoreRepository: StoreRepository,
  MemberRepository: MemberRepository,
  ChangeLogRepository: ChangeLogRepository,
  NotificationsRepository: NotificationsRepository,
  AssetRepository: AssetRepository,
  CustomerSegmentsRepository: CustomerSegmentsRepository,
  IntegrationRepository: IntegrationRepository,
  ListEntryRepository: ListEntryRepository,
  ReviewRepository: ReviewRepository,
  ReturnRepository: ReturnRepository,
  CmsRepository: CmsRepository,
  DynamicPropertyRepository: DynamicPropertyRepository,
  AssociationRepository:AssociationRepository,
};
