import { createEnv } from '@t3-oss/env-nextjs';
import { z } from 'zod';

const isBoolean = (input:any) => {
  const value = input.toString();
  if (value === '1' || value === 'true') {
    return true;
  } else if (value === '0' || value === 'false') {
    return false;
  } else throw Error(`Invalid boolean`);
};

const ClientTypes = Object.freeze({
  RestAPI: 'RestAPI',
  GraphQL: 'GraphQL',
});
const CultureNames = Object.freeze({
  US: 'en-US',
  EG: 'ar-EG',
});
const Currencies = Object.freeze({
  EGP: 'EGP',
  USD: 'USD',
});

const checkoutProcessSchema = z.enum(['InventoryStock', 'Pre-Order', 'Availability']);
const checkoutProcessesSchema = z.string()
  .transform(str => str.split(','))
  .pipe(z.array(checkoutProcessSchema))
  .default(['Availability']);


export const env = createEnv({
  server: {
    API_BASE_URL: z.string().url(),
    API_TYPE: z.nativeEnum(ClientTypes),
    DEFAULT_CULTURE_NAME: z.nativeEnum(CultureNames),
    DEFAULT_CURRENCY: z.nativeEnum(Currencies),
    OUT_OF_STOCK_BEHAVIOR: z.enum(['on', 'off', 'sorted']),
    STORE_ID: z.string().min(3),
    CATALOG_ID: z.string().min(3),
    SITE_NAME: z.string().min(3).max(60),
    SITE_DESCRIPTION_EN: z.string().min(10).max(300),
    SITE_DESCRIPTION_AR: z.string().min(10).max(300),
    SITE_DOMAIN: z.string().url(),
    NEXTAUTH_SECRET: z.string().min(1),
    NEXTAUTH_URL: z.string().min(1),
    RESET_PASSWORD_WEB_HOOK: z.string().min(1),
    HASH_SECRET: z.string().min(128),
    REVIEWS_MODE: z.enum(['All', 'Approved', 'Accepted', 'None']),
    STOCK_MODE: z.enum(['inStock', 'All', 'inStockDescending']),
    IS_MULTIPLE_WAREHOUSE: z
      .enum(['0', '1', 'true', 'false'])
      .default('false')
      .transform(value => isBoolean(value)),
    QNB_PAYMENT_GATEWAY_ASSET_SCRIPTS_URL: z.optional(z.string().url()),
    STORE_FRONT_DOMAIN: z.string().url(),
    STORE_FRONT_INVOICE_PATH: z.string().url(),
    DP_DELIVERY_DATE_NAME: z.string(),
    DP_PRE_ORDER_NAME: z.string(),
    API_KEY: z.optional(z.string()),
    DP_ORDER_SOURCE_NAME: z.string(),
    DP_ORDER_SOURCE_PROPERTY_ID: z.string(),
    DP_CART_ORDER_SOURCE_NAME: z.string(),
    DP_CALL_CENTER_CART_ORDER_SOURCE_VALUE: z.string(),
    DP_CALL_CENTER_ORDER_SOURCE_VALUE: z.string(),
    DP_CART_ORDER_SOURCE_PROPERTY_ID: z.string(),
    CLIENT_ID: z.optional(z.string()),
    CLIENT_SECRET: z.optional(z.string()),
    CHECKOUT_PROCESSES:  checkoutProcessesSchema.optional(),
  },
  client: {
    NEXT_PUBLIC_STORE_ID: z.string().min(3).max(60),
    NEXT_PUBLIC_SITE_NAME: z.string().min(3).max(60),
    NEXT_PUBLIC_COLOR_PROPERTY_ID: z.string(),
    NEXT_PUBLIC_SIZE_PROPERTY_ID: z.string(),
  },
  // If you're using Next.js < 13.4.4, you'll need to specify the runtimeEnv manually
  runtimeEnv: {
    API_BASE_URL: process.env.API_BASE_URL,
    API_TYPE: process.env.API_TYPE,
    DEFAULT_CULTURE_NAME: process.env.DEFAULT_CULTURE_NAME,
    DEFAULT_CURRENCY: process.env.DEFAULT_CURRENCY,
    OUT_OF_STOCK_BEHAVIOR: process.env.OUT_OF_STOCK_BEHAVIOR,
    STORE_ID: process.env.STORE_ID,
    CATALOG_ID: process.env.CATALOG_ID,
    SITE_NAME: process.env.SITE_NAME,
    SITE_DESCRIPTION_EN: process.env.SITE_DESCRIPTION_EN,
    SITE_DESCRIPTION_AR: process.env.SITE_DESCRIPTION_AR,
    SITE_DOMAIN: process.env.SITE_DOMAIN,
    NEXTAUTH_SECRET: process.env.NEXTAUTH_SECRET,
    NEXTAUTH_URL: process.env.NEXTAUTH_URL,
    RESET_PASSWORD_WEB_HOOK: process.env.RESET_PASSWORD_WEB_HOOK,
    HASH_SECRET: process.env.HASH_SECRET,
    REVIEWS_MODE: process.env.REVIEWS_MODE,
    STOCK_MODE: process.env.STOCK_MODE,
    IS_MULTIPLE_WAREHOUSE: process.env.IS_MULTIPLE_WAREHOUSE,
    QNB_PAYMENT_GATEWAY_ASSET_SCRIPTS_URL: process.env.QNB_PAYMENT_GATEWAY_ASSET_SCRIPTS_URL,
    STORE_FRONT_DOMAIN: process.env.STORE_FRONT_DOMAIN,
    STORE_FRONT_INVOICE_PATH: process.env.STORE_FRONT_INVOICE_PATH,
    NEXT_PUBLIC_STORE_ID: process.env.NEXT_PUBLIC_STORE_ID,
    NEXT_PUBLIC_SITE_NAME: process.env.NEXT_PUBLIC_SITE_NAME,
    NEXT_PUBLIC_SIZE_PROPERTY_ID: process.env.NEXT_PUBLIC_SIZE_PROPERTY_ID,
    NEXT_PUBLIC_COLOR_PROPERTY_ID: process.env.NEXT_PUBLIC_COLOR_PROPERTY_ID,
    DP_DELIVERY_DATE_NAME: process.env.DP_DELIVERY_DATE_NAME,
    DP_PRE_ORDER_NAME: process.env.DP_PRE_ORDER_NAME,
    API_KEY: process.env.API_KEY,
    DP_ORDER_SOURCE_NAME: process.env.DP_ORDER_SOURCE_NAME,
    DP_ORDER_SOURCE_PROPERTY_ID: process.env.DP_ORDER_SOURCE_PROPERTY_ID,
    DP_CART_ORDER_SOURCE_NAME: process.env.DP_CART_ORDER_SOURCE_NAME,
    DP_CALL_CENTER_CART_ORDER_SOURCE_VALUE: process.env.DP_CALL_CENTER_CART_ORDER_SOURCE_VALUE,
    DP_CALL_CENTER_ORDER_SOURCE_VALUE: process.env.DP_CALL_CENTER_ORDER_SOURCE_VALUE,
    DP_CART_ORDER_SOURCE_PROPERTY_ID: process.env.DP_CART_ORDER_SOURCE_PROPERTY_ID,
    CLIENT_ID: process.env.CLIENT_ID,
    CLIENT_SECRET: process.env.CLIENT_SECRET,
    CHECKOUT_PROCESSES: process.env.CHECKOUT_PROCESSES,
  },
});
