import * as Account from './account/actions';
import * as Reports from './reports/actions';
import * as Order from './order/actions';
import * as Catalog from './catalog/actions';
import * as Category from './category/actions';
import * as Promotion from './promotion/actions';
import * as Product from './product/actions';
import * as Cart from './cart/actions';
import * as Customer from './customer/actions';
import * as Employee from './employee/actions';
import * as Organization from './organization/actions';
import * as Warehouse from './warehouse/actions';
import * as User from './user/actions';
import * as Role from './role/actions';
import * as Price from './price/actions';
import * as Setting from './setting/actions';
import * as Shipping from './shipping/actions';
import * as Payment from './payment/actions';
import * as Store from './store/actions';
import * as Member from './member/actions';
import * as ChangeLogs from './change-logs/actions';
import * as NotificationCenter from './notification-center/actions';
import * as Asset from './asset/actions';
import * as CustomerSegment from './customer-segment/actions';
import * as Integration from './integration/actions';
import * as ListEntry from './list-entry/actions';
import * as Review from './review/actions';
import * as Return from './return/actions';
import * as Cms from './cms/actions';
import * as DynamicProperty from './dynamic-property/actions';
import * as Association from "./association/actions"

export const Actions = {
  account: Account,
  reports: Reports,
  order: Order,
  catalog: Catalog,
  category: Category,
  promotion: Promotion,
  product: Product,
  cart: Cart,
  customer: Customer,
  employee: Employee,
  organization: Organization,
  warehouse: Warehouse,
  user: User,
  role: Role,
  price: Price,
  setting: Setting,
  shipping: Shipping,
  payment: Payment,
  store: Store,
  member: Member,
  changeLogs: ChangeLogs,
  notificationCenter: NotificationCenter,
  assets: Asset,
  customerSegment: CustomerSegment,
  integration: Integration,
  listEntry: ListEntry,
  review: Review,
  return: Return,
  cms: Cms,
  dynamicProperty: DynamicProperty,
  association: Association
};

export { CommonSchemas } from './common-schemas';
export { Schema as OrdersSchema } from './order/schema';
export { Schema as CatalogSchema } from './catalog/schema';
export { Schema as CategorySchema } from './category/schema';
export { Schema as PromotionSchema } from './promotion/schema';
export { Schema as ProductSchema } from './product/schema';
export { Schema as CartSchema } from './cart/schema';
export { Schema as CustomerSchema } from './customer/schema';
export { Schema as EmployeeSchema } from './employee/schema';
export { Schema as OrganizationSchema } from './organization/schema';
export { Schema as WarehouseSchema } from './warehouse/schema';
export { Schema as UserSchema } from './user/schema';
export { Schema as RoleSchema } from './role/schema';
export { Schema as PriceSchema } from './price/schema';
export { Schema as SettingSchema } from './setting/schema';
export { Schema as ShippingSchema } from './shipping/schema';
export { Schema as PaymentSchema } from './payment/schema';
export { Schema as StoreSchema } from './store/schema';
export { Schema as MemberSchema } from './member/schema';
export { Schema as ChangeLogsSchema } from './change-logs/schema';
export { Schema as NotificationCenterSchema } from './notification-center/schema';
export { Schema as assetsSchema } from './asset/schema';
export { Schema as CustomerSegmentSchema } from './customer-segment/schema';
export { Schema as integrationSchema } from './integration/schema';
export { Schema as listEntrySchema } from './list-entry/schema';
export { Schema as ReviewSchema } from './review/schema';
export { Schema as ReturnSchema } from './return/schema';
export { Schema as CmsSchema } from './cms/schema';
export { Schema as DynamicPropertySchema } from './dynamic-property/schema';
export { Schema as AssociationSchema } from './association/schema';
