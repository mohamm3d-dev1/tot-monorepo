import { getLocale } from "next-intl/server";
import { getServerSession } from "next-auth";

import { env } from "./env.js";
/* Rest */
import { DTO, Models, ServiceFactory } from "../rest";
/* Graph */
import { GDTO, GServiceFactory } from "../graph";

import { Utils } from "./utils";

export class Context {
  public _services?: ServiceFactory;
  public _g_services?: GServiceFactory;
  public _g_selectedInventory?: GDTO.IFulfillmentCenterDTO;
  private _currency: Models.Currencies = Utils.valueToEnum(
    Models.Currencies,
    env.DEFAULT_CURRENCY
  ) as unknown as Models.Currencies;
  private authOptions = (globalThis as any).authOptions;

  constructor() {}

  private async getCurrentCultureName(): Promise<Models.CultureNames> {
    const locale = await getLocale();
    const defaultCultureName = Utils.valueToEnum(
      Models.CultureNames,
      env.DEFAULT_CULTURE_NAME
    ) as unknown as Models.CultureNames;

    if (locale) {
      return locale === "ar" ? Models.CultureNames.EG : Models.CultureNames.US;
    } else return defaultCultureName;
  }

  public setCurrency(currency: Models.Currencies) {
    this._currency = currency;
  }

  public async buildServiceContext(
    accessToken?: string,
    userId?: string
  ): Promise<Context> {
    const session: any = await getServerSession(this.authOptions);
    const cultureName = await this.getCurrentCultureName();

    let user: DTO.IUserDTO | undefined = { ...session?.user } as
      | DTO.IUserDTO
      | undefined;
    if (!user && userId) {
      user = {
        id: userId,
        userName: "Guest",
        emailConfirmed: false,
        forcePasswordChange: false,
        isAdministrator: false,
        lockedState: false,
        lockoutEnabled: false,
        passwordExpired: false,
        accessFailedCount: 0,
        twoFactorEnabled: false,
      } as DTO.IUserDTO;
    }

    this._services = new ServiceFactory({
      basePath: env.API_BASE_URL,
      client: Models.ClientTypes.RestAPI,
      isMultipleWarehouse: env.IS_MULTIPLE_WAREHOUSE,
      defaultCultureName: cultureName,
      defaultCurrency: this._currency,
      stockMode: env.STOCK_MODE,
      selectedStoreId: env.STORE_ID,
      selectedCatalogId: env.CATALOG_ID,
      accessToken: session?.jwt?.accessToken ?? accessToken,
      user,
      resetPasswordWebHook: env.RESET_PASSWORD_WEB_HOOK,
      hashSignSecret: env.HASH_SECRET,
      reviewsMode: env.REVIEWS_MODE,
      checkoutProcessMode: "AllSettled",
      checkoutProcesses: env.CHECKOUT_PROCESSES ?? ["Availability"],
    })
      .registerAccountServices()
      .registerReportsServices()
      .registerOrderServices()
      .registerCatalogServices()
      .registerCategoryServices()
      .registerPromotionServices()
      .registerProductServices()
      .registerCartServices()
      .registerCustomerServices()
      .registerEmployeeServices()
      .registerOrganizationServices()
      .registerWarehouseServices()
      .registerRoleServices()
      .registerUserServices()
      .registerPriceServices()
      .registerSettingServices()
      .registerPaymentServices()
      .registerShippingServices()
      .registerStoreServices()
      .registerMemberServices()
      .registerChangeLogsServices()
      .registerNotificationCenterServices()
      .registerAssetServices()
      .registerMarketingServices()
      .registerIntegrationServices()
      .registerListEntryServices()
      .registerReviewServices()
      .registerReturnServices()
      .registerCmsServices()
      .registerDynamicPropertyServices()
      .registerAssociationServices();

    return this;
  }

  public async buildGServiceContext(
    accessToken?: string,
    userId?: string
  ): Promise<Context> {
    const session: any = await getServerSession(this.authOptions);
    const cultureName = await this.getCurrentCultureName();

    this._g_selectedInventory = session?.selectedInventory;

    let user: GDTO.IUserDTO | undefined = {
      ...session?.user,
      fulfillmentCenter: session?.selectedInventory,
    } as GDTO.IUserDTO | undefined;
    if (!user && userId) {
      user = {
        id: userId,
        userName: "Guest",
        emailConfirmed: false,
        forcePasswordChange: false,
        isAdministrator: false,
        lockedState: false,
        lockoutEnabled: false,
        passwordExpired: false,
        accessFailedCount: 0,
        twoFactorEnabled: false,
        fulfillmentCenter: session?.selectedInventory,
      } as GDTO.IUserDTO;
    }

    this._g_services = new GServiceFactory({
      basePath: env.API_BASE_URL,
      client: Models.ClientTypes.GraphQL,
      isMultipleWarehouse: env.IS_MULTIPLE_WAREHOUSE,
      defaultCultureName: cultureName,
      defaultCurrency: this._currency,
      stockMode: env.STOCK_MODE,
      selectedStoreId: env.STORE_ID,
      selectedCatalogId: env.CATALOG_ID,
      accessToken: session?.jwt?.accessToken ?? accessToken,
      user,
      resetPasswordWebHook: env.RESET_PASSWORD_WEB_HOOK,
      hashSignSecret: env.HASH_SECRET,
      reviewsMode: env.REVIEWS_MODE,
      checkoutProcessMode: "AllSettled",
      checkoutProcesses: env.CHECKOUT_PROCESSES ?? ["Availability"],
      apiKey: env.API_KEY,
      isAnonymous: !(session?.jwt?.accessToken ?? accessToken),
      clientCredentials:
        env.CLIENT_ID && env.CLIENT_SECRET
          ? { id: env.CLIENT_ID, secret: env.CLIENT_SECRET }
          : undefined,
    })
      .registerProductServices()
      .registerAccountServices()
      .registerFulfillmentCenterServices()
      .registerCartServices()
      .registerPaymentServices()
      .registerIntegrationServices()
      .registerMenuServices()
      .registerCouponServices()
      .registerCategoryServices()
      .registerStoreServices()
      .registerDynamicContentServices()
      .registerOrderServices()
      .registerPromotionServices();

    return this;
  }
}
