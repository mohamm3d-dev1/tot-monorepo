export enum FileSizeType {
  B = 'b',
  GB = 'GB',
  KB = 'KB',
  MB = 'MB',
  TB = 'TB',
  PB = 'PB',
  EB = 'EB',
  ZB = 'ZB',
  YB = 'YB',
}

export enum Locals {
  en,
  ar,
}

export const DefaultLangCode = 'ar-EG';
export const DefaultCountry = { code: 'EGY', name: 'Egypt' };
export const DefaultProductDescriptionType = 'FullReview';

export enum CustomerOrderStatus {
  New = 'New',
  NotPayed = 'Not payed',
  Pending = 'Pending',
  Processing = 'Processing',
  ReadyToSend = 'Ready to send',
  Cancelled = 'Cancelled',
  PartiallySent = 'Partially sent',
  Completed = 'Completed',
  Prepared = 'Prepared',
  Shipping = 'Shipping',
  Paid = 'Paid',
  Rejected = 'Rejected',
  PartiallyPaid = 'PartiallyPaid',
  Accepted = 'Accepted',
}

export enum ShipmentStatus {
  New = 'New',
  PickPack = 'PickPack',
  Cancelled = 'Cancelled',
  ReadyToSend = 'ReadyToSend',
  Sent = 'Sent',
}

export enum OrderOperationTypes {
  PaymentIn,
  Shipment,
  CustomerOrder,
  Refund,
  Capture,
}

export enum ObjectTypes {
  CustomerOrder = 'TotPlatform.OrdersModule.Core.Model.CustomerOrder',
}

export enum DynamicPropertyValueType {
  Undefined,
  ShortText,
  LongText,
  Integer,
  Decimal,
  DateTime,
  Boolean,
  Html,
  Image,
}

export enum SecurityUserRoles {
  Administrator = '__administrator',
  MarketingManager = 'Marketing Manager',
  CallCenterAgent = 'Call Center Agent',
  StoreManager = 'Store Manager',
}

export enum ChangeLogTypes {
  Member = 'Member',
  ApplicationUser = 'ApplicationUser',
  Category = 'Category',
  CatalogProduct = 'CatalogProduct',
  CsvProduct = 'CsvProduct',
  CustomerOrder = 'CustomerOrder',
  Coupon = 'Coupon',
  DynamicPromotion = 'DynamicPromotion',
  InventoryInfo = 'InventoryInfo',
  Store = 'Store',
}

export enum DynamicPropertyValueTypes {
  Undefined = 'Undefined',
  ShortText = 'ShortText',
  LongText = 'LongText',
  Integer = 'Integer',
  Decimal = 'Number',
  DateTime = 'DateTime',
  Boolean = 'Boolean',
  Html = 'Html',
  Image = 'Image',
  GeoPoint = 'GeoPoint',
  CatalogDictionary = 'CatalogDictionary',
  StoreDictionary = 'StoreDictionary',
}

export const sysPaths = ['/403', '/505', '/offline', '/auth/login'];

export const addressType = [
  { label: 'Billing', value: 'Billing' },
  { label: 'Shipping', value: 'Shipping' },
  { label: 'BillingAndShipping', value: 'BillingAndShipping' },
];

export const menuTypes = [{ label: 'Main Menu', value: 'MM' }];

export const CatalogDynamicPropertyValueTypes = [
  { label: 'ShortText', value: 'ShortText' },
  { label: 'LongText', value: 'LongText' },
  { label: 'DecimalNumber', value: 'Number' },
  { label: 'DateTime', value: 'DateTime' },
  { label: 'Boolean', value: 'Boolean' },
  { label: 'Number', value: 'Integer' },
  { label: 'GeoPoint', value: 'GeoPoint' },
];

export enum ownerTypes {
  Product = 'Product',
}

export enum entityTypes {
  Product = 'Product',
  Vendor = 'Vendor',
}

export const LookupConstants = {
  defaultTake: 20,
  defaultMaxItems: 1000,
  keyword: "keyword",
};
