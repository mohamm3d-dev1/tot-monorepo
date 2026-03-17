"use client";

import { useFormikContext } from "formik";
import { useLocale } from "next-intl";
import { AccountStatusLookup } from "./AccountStatusLookup";
import { AccountTypesLookup } from "./AccountTypesLookup";
import { CatalogDictionaryItemsLookup } from "./CatalogDictionaryItemsLookup";
import { CatalogLookup } from "./CatalogLookup";
import { CategoryLookup } from "./CategoryLookup";
import { ContactStatusLookup } from "./ContactStatusLookup";
import { CountriesLookup } from "./CountriesLookup";
import { CouponsLookup } from "./CouponsLookup";
import { CurrencyLookup } from "./CurrencyLookup";
import { CustomersOuterIdLookup } from "./CustomersOuterIdLookup";
import { DictionaryItemsLookup } from "./DictionaryItemsLookup";
import { EmployeesOuterId } from "./EmployeesOuterId";
import { FulfillmentCenterLookup } from "./FulfillmentCenterLookup";
import { ImageCategoriesLookup } from "./ImageCategoriesLookup";
import { LanguageLookup } from "./LanguageLookup";
import { MeasureUnitsLookup } from "./MeasureUnitsLookup";
import { MemberLookup } from "./MemberLookup";
import { OrderStatusLookup } from "./OrderStatusLookup";
import { OrganizationLookup } from "./OrganizationLookup";
import { PermissionsLookup } from "./PermissionsLookup";
import { PriceListLookup } from "./PriceListLookup";
import { ProductAssociationTypeLookup } from "./ProductAssociationTypeLookup";
import { ProductsLookup } from "./ProductsLookup";
import { PromotionLookup } from "./PromotionLookup";
import { ReviewTypeLookup } from "./ReviewTypeLookup";
import { RolesLookup } from "./RolesLookup";
import { StoreLookup } from "./StoreLookup";
import { TaxLookup } from "./TaxLookup";
import { TimezonesLookup } from "./TimezonesLookup";
import { UserGroupsLookup } from "./UserGroupsLookup";
import { VendorsOuterId } from "./VendorsOuterId";
import { WarehousesOuterIdLookup } from "./WarehousesOuterIdLookup";
import { WeightUnitsLookup } from "./WeightUnitsLookup";
import { ContentLinksLookup } from "./ContentLinksLookup";
import { MenuTypeLookup } from "./MenuTypeLookup";
import { CategoryTreeLookup } from "./CategoryTreeLookup";

export const LookupComponent = (name: string, props: any) => {
  const { values } = useFormikContext();
  const locale = useLocale();
  switch (name) {
    case "catalog-lookup":
      return <CatalogLookup {...props} />;
    case "language-lookup":
      return <LanguageLookup {...props} />;
    case "category-lookup":
      const catalogId = (values as any)?.catalogId;
      const combinedProps = { catalogId, ...props };
      return <CategoryLookup {...combinedProps} />;
    case "tax-lookup":
      return <TaxLookup {...props} />;
    case "orderStatus-lookup":
      return <OrderStatusLookup {...props} />;
    case "store-lookup":
      return <StoreLookup {...props} />;
    case "promotions-lookup":
      return <PromotionLookup {...props} />;
    case "coupons-lookup":
      return <CouponsLookup {...props} />;
    case "contactStatues-lookup":
      return <ContactStatusLookup {...props} />;
    case "organization-lookup":
      return <OrganizationLookup {...props} />;
    case "member-lookup":
      return <MemberLookup {...props} />;
    case "countries-lookup":
      return <CountriesLookup {...props} />;
    case "priceList-lookup":
      return <PriceListLookup {...props} />;
    case "currency-lookup":
      return <CurrencyLookup {...props} />;
    case "permissions-lookup":
      return <PermissionsLookup {...props} />;
    case "role-lookup":
      return <RolesLookup {...props} />;
    case "accountStatuses-lookup":
      return <AccountStatusLookup {...props} />;
    case "accountTypes-lookup":
      return <AccountTypesLookup {...props} />;
    case "reviewType-lookup":
      return <ReviewTypeLookup {...props} />;
    case "measureUnits-lookup":
      return <MeasureUnitsLookup {...props} />;
    case "wightUnits-lookup":
      return <WeightUnitsLookup {...props} />;
    case "associationType-lookup":
      return <ProductAssociationTypeLookup {...props} />;
    case "product-lookup":
      return <ProductsLookup {...props} />;
    case "fulfillmentCenter-lookup":
      return <FulfillmentCenterLookup {...props} />;
    case "imageCategories-lookup":
      return <ImageCategoriesLookup {...props} />;
    case "userGroups-lookup":
      return <UserGroupsLookup {...props} />;
    case "timezones-lookup":
      return <TimezonesLookup {...props} />;
    case "customersOuterId-lookup":
      return <CustomersOuterIdLookup {...props} />;
    case "employeesOuterId-lookup":
      return <EmployeesOuterId {...props} />;
    case "warehousesOuterId-lookup":
      return <WarehousesOuterIdLookup {...props} />;
    case "vendorsOuterId-lookup":
      return <VendorsOuterId {...props} />;
    case "dictionaryItems-lookup":
      return <DictionaryItemsLookup {...props} />;
    case "catalogDictionaryItems-lookup":
      const dictionariesProps = { locale, ...props };
      return <CatalogDictionaryItemsLookup {...dictionariesProps} />;
    case "content-links-lookup":
      return <ContentLinksLookup {...props} />;
    case "menu-type-lookup":
      return <MenuTypeLookup {...props} />;
    case "categoryTree-lookup":
      return <CategoryTreeLookup {...props} />;
    default:
      return "";
  }
};
