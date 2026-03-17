import { Utils } from "../../../../utils";
import { DTO } from "@tot/core";

import * as yup from "yup";
import _ from "lodash";

export type TriggerValues = {
  triggerValues?: {
    [key in DynamicPropertyInitialValuesTypes]?: {
      key?: string;
      value?: string;
    };
  };
};

export enum DynamicPropertyTypes {
  "store" = "TotPlatform.StoreModule.Core.Model.Store",
  "organization" = "TotPlatform.CustomerModule.Core.Model.Organization",
  "customer" = "TotPlatform.CustomerModule.Core.Model.Contact",
  "vendor" = "TotPlatform.CustomerModule.Core.Model.Vendor",
  "employee" = "TotPlatform.CustomerModule.Core.Model.Employee",
  "customerOrder" = "TotPlatform.OrdersModule.Core.Model.CustomerOrder",
  "fulfillmentCenter" = "TotPlatform.InventoryModule.Core.Model.FulfillmentCenter",
  "lineItem" = "TotPlatform.CartModule.Core.Model.LineItem",
  "payment" = "TotPlatform.CartModule.Core.Model.Payment",
  "shipment" = "TotPlatform.CartModule.Core.Model.Shipment",
  "shoppingCart" = "TotPlatform.CartModule.Core.Model.ShoppingCart",
  "paymentIn" = "TotPlatform.OrdersModule.Core.Model.PaymentIn",
  "orderShipment" = "TotPlatform.OrdersModule.Core.Model.Shipment",
  "capture" = "TotPlatform.OrdersModule.Core.Model.Capture",
  "refund" = "TotPlatform.OrdersModule.Core.Model.Refund",
  "orderLineItem" = "TotPlatform.OrdersModule.Core.Model.LineItem",
  "dynamicContentItem" = "TotPlatform.MarketingModule.Core.Model.DynamicContentItem",
  "frontMatterHeaders" = "TotPlatform.ContentModule.Core.Model.FrontMatterHeaders",
  "quoteRequest" = "TotPlatform.QuoteModule.Core.Models.QuoteRequest",
  "contract" = "TotPlatform.Contracts.Core.Models.Contract",
  "product" = "Product",
  "catalog" = "Catalog",
  "category" = "Category",
}
export type FormType =
  | "catalog"
  | "store"
  | "customer"
  | "organization"
  | "vendor"
  | "employee"
  | "order"
  | "warehouse";

const createYupSchema = (
  schema: Record<string, any>,
  config: any,
  locale: string,
  t: any
) => {
  if (!config) {
    return schema;
  }

  const {
    validationRules = [],
    required,
    isRequired,
    type,
    valueType,
  } = config;
  const { isUnique, charCountMin, charCountMax, regExp } =
    validationRules[0] ?? [];

  type propArraySchema = yup.ArraySchema<any, any, any, any>;

  const isDictionary =
    (Utils.isIDynamicPropertyDTO(config) && config.isDictionary) ||
    (Utils.isICatalogDynamicPropertyDTO(config) && config.dictionary);
  const isMultiValue =
    (Utils.isIDynamicPropertyDTO(config) && config.isArray) ||
    (Utils.isICatalogDynamicPropertyDTO(config) && config.multivalue);
  const propIsRequired = isRequired || required;

  // Map to resolve valueType to a Yup validator
  const typeValidatorMap = (key: string) =>
    new Map<string, yup.Schema>([
      ["ShortText", yup.string()], // e.g., 500 characters
      ["LongText", yup.string()], // e.g., textarea
      ["Integer", yup.number().integer()],
      ["Decimal", yup.number()],
      ["DateTime", yup.date()],
      ["Boolean", yup.boolean()],
      ["Html", yup.string()],
      ["Image", yup.mixed()],
      ["GeoPoint", yup.string()],
    ]).get(key) ?? yup.string();

  // Default to string validator if valueType/type not in the map
  let validator = typeValidatorMap(valueType ?? type);

  // Handle required validation
  if (isDictionary || isMultiValue) validator = yup.array();
  if (propIsRequired) {
    if (!isDictionary && !isMultiValue) {
      validator = validator.required(
        t("REQUIRED_FIELD", { name: getDPLabel(config, locale) })
      );
    } else {
      validator = (validator as propArraySchema).min(
        1,
        t("REQUIRED_FIELD", { name: getDPLabel(config, locale) })
      );
    }
  } else {
    validator = validator.nullable();
  }

  // // String-specific validations
  if (
    (valueType === "ShortText" || valueType === "LongText") &&
    (!isMultiValue || !isDictionary)
  ) {
    if (charCountMin != null) {
      validator = (validator as yup.StringSchema).min(
        charCountMin,
        t("ERROR_MIN_CHAR_COUNT", { count: charCountMin })
      );
    }
    if (charCountMax != null) {
      validator = (validator as yup.StringSchema).max(
        charCountMax,
        t("ERROR_MAX_CHAR_COUNT", { count: charCountMax })
      );
    }
  }

  if (isMultiValue || isDictionary) {
    if (charCountMin != null) {
      validator = (validator as propArraySchema).min(
        charCountMin,
        t("ERROR_MIN_CHAR_COUNT", { count: charCountMin })
      );
    }
    if (charCountMax != null) {
      validator = (validator as propArraySchema).max(
        charCountMax,
        t("ERROR_MAX_CHAR_COUNT", { count: charCountMax })
      );
    }
  }
  if (
    (valueType === "Integer" || valueType === "Decimal") &&
    (!isMultiValue || !isDictionary)
  ) {
    // // Number-specific validations
    if (charCountMin != null) {
      validator = (validator as yup.NumberSchema).min(
        charCountMin,
        t("ERROR_MIN_NUM_COUNT", { count: charCountMin })
      );
    }
    if (charCountMax != null) {
      validator = (validator as yup.NumberSchema).max(
        charCountMax,
        t("ERROR_MAX_NUM_COUNT", { count: charCountMax })
      );
    }
  }

  if (regExp) {
    try {
      const regex = new RegExp(regExp);
      validator = (validator as any).trim().matches(regex, "Invalid format");
    } catch (error) {
      console.warn(`Invalid regex pattern: "${regExp}"`);
    }
  }

  // // Placeholder for uniqueness validation (requires backend check)
  // if (isUnique) {
  //   validator = validator.test('is-unique', 'This value must be unique', async value => {
  //     if (!value) return true; // Skip validation if no value
  //     const isUnique = true;
  //     return isUnique;
  //   });
  // }
  if (!isDictionary && !isMultiValue) {
    // Add the validator to the schema

    schema[config.name] = yup.object().shape({
      values: yup.array().of(yup.object().shape({ value: validator })),
    });
  } else {
    schema[config.name] = yup.object().shape({
      values: validator,
    });
  }

  return schema;
};

const buildYupSchema = (
  properties: any[],
  dynamicPropertiesPropName: string,
  formSchema: any,
  locale: string,
  t: any
) => {
  let schema: any = {};

  properties?.forEach((property) => {
    schema = createYupSchema(schema, property, locale, t);
  });

  return yup.object().shape({
    ...formSchema.fields, // Include all fields from validationSchema
    [dynamicPropertiesPropName]: yup.array().of(
      yup.lazy((item) => {
        const { name } = item || {};
        if (!name || !schema[name]) {
          return yup.mixed();
        }
        return schema[name];
      })
    ),
  });
};
export enum DynamicPropertyValueTypes {
  Undefined = "Undefined",
  ShortText = "ShortText",
  LongText = "LongText",
  Integer = "Integer",
  Decimal = "Number",
  DateTime = "DateTime",
  Boolean = "Boolean",
  Html = "Html",
  Image = "Image",
  Images = "Images",
  GeoPoint = "GeoPoint",
  CatalogDictionary = "CatalogDictionary",
  StoreDictionary = "StoreDictionary",
}


const getFieldType = (type: string): string => {
  switch (type) {
    case DynamicPropertyValueTypes.CatalogDictionary:
      return "catalogDictionaryItems-lookup";
    case DynamicPropertyValueTypes.StoreDictionary:
      return "dictionaryItems-lookup";
    case DynamicPropertyValueTypes.ShortText:
      return "text";
    case DynamicPropertyValueTypes.LongText:
      return "editor";
    case DynamicPropertyValueTypes.DateTime:
      return "date";
    case DynamicPropertyValueTypes.Boolean:
      return "checkbox";
    case DynamicPropertyValueTypes.Html:
      return "editor";
    case DynamicPropertyValueTypes.Image:
    case DynamicPropertyValueTypes.Images:
      return "file";
    case DynamicPropertyValueTypes.Decimal:
    case DynamicPropertyValueTypes.Integer:
      return "number";

    default:
      return "text";
  }
};
const switchDynamicPropertyType = (type: string) => {
  switch (type) {
    case "TotPlatform.StoreModule.Core.Model.Store":
      return "store";
    case "TotPlatform.CustomerModule.Core.Model.Organization":
      return "organization";
    case "TotPlatform.CustomerModule.Core.Model.Contact":
      return "customer";
    case "TotPlatform.CustomerModule.Core.Model.Vendor":
      return "vendor";
    case "TotPlatform.CustomerModule.Core.Model.Employee":
      return "employee";
    // case 'TotPlatform.CartModule.Core.Model.LineItem':
    //   return 'lineItem';
    // case 'TotPlatform.CartModule.Core.Model.Payment':
    //   return 'payment';
    // case 'TotPlatform.CartModule.Core.Model.Shipment':
    //   return 'shipment';
    // case 'TotPlatform.CartModule.Core.Model.ShoppingCart':
    //   return 'shoppingCart';
    // case 'TotPlatform.InventoryModule.Core.Model.FulfillmentCenter':
    //   return 'fulfillmentCenter';
    case "TotPlatform.OrdersModule.Core.Model.CustomerOrder":
      return "order";
    // case 'TotPlatform.OrdersModule.Core.Model.PaymentIn':
    //   return 'paymentIn';
    // case 'TotPlatform.OrdersModule.Core.Model.Shipment':
    //   return 'orderShipment';
    // case 'TotPlatform.OrdersModule.Core.Model.Capture':
    //   return 'capture';
    // case 'TotPlatform.OrdersModule.Core.Model.Refund':
    //   return 'refund';
    // case 'TotPlatform.OrdersModule.Core.Model.LineItem':
    //   return 'orderLineItem';
    // case 'TotPlatform.MarketingModule.Core.Model.DynamicContentItem':
    //   return 'dynamicContentItem';
    // case 'TotPlatform.ContentModule.Core.Model.FrontMatterHeaders':
    //   return 'frontMatterHeaders';
    // case 'TotPlatform.QuoteModule.Core.Models.QuoteRequest':
    //   return 'quoteRequest';
    // case 'TotPlatform.Contracts.Core.Models.Contract':
    //   return 'contract';
    default:
      return undefined; // Default case
  }
};

const getDynamicPropertyObjectType = (type: string) => {
  switch (type) {
    case "store":
      return DynamicPropertyTypes.store;
    case "customer":
      return DynamicPropertyTypes.customer;
    case "organization":
      return DynamicPropertyTypes.organization;
    case "employee":
      return DynamicPropertyTypes.employee;
    case "vendor":
      return DynamicPropertyTypes.vendor;
    case "order":
      return DynamicPropertyTypes.customerOrder;
    case "warehouse":
      return DynamicPropertyTypes.fulfillmentCenter;
    default:
      return DynamicPropertyTypes.store;
  }
};

const getFilteredCatalogProperties = (
  existingProperties:
    | DTO.ICatalogDynamicPropertyDTO[]
    | DTO.IDynamicPropertyDTO[],
  newProperties: DTO.ICatalogDynamicPropertyDTO[] | DTO.IDynamicPropertyDTO[]
) => {
  if (newProperties.length === 0) return existingProperties;
  const filteredExistingProperties = existingProperties.filter(
    (prop) => prop.id
  );
  const filteredNewProperties = newProperties.filter((prop) => prop.id);
  const hasNewProperties = filteredExistingProperties.some(
    (prop: any) =>
      prop.catalogId !== null &&
      !filteredNewProperties.some(
        (newProp: any) => newProp.catalogId === prop.catalogId
      )
  );
  const newPropertiesValues = hasNewProperties
    ? newProperties
    : [...(filteredExistingProperties ?? []), ...(filteredNewProperties ?? [])];
  return _.uniqBy(newPropertiesValues, "id");
};

const getFilteredStoreProperties = (
  existingProperties:
    | DTO.ICatalogDynamicPropertyDTO[]
    | DTO.IDynamicPropertyDTO[],
  newProperties: DTO.ICatalogDynamicPropertyDTO[] | DTO.IDynamicPropertyDTO[]
) => {
  if (newProperties.length === 0) return existingProperties;

  return newProperties.map((newProp) => {
    const existingProp = existingProperties.find(
      (existingProp) => existingProp.id === newProp.id
    );

    return existingProp ? { ...newProp, values: existingProp.values } : newProp;
  });
};

const initializePropertyValues = (
  dp: DTO.ICatalogDynamicPropertyDTO | DTO.IDynamicPropertyDTO,
  supportedLanguages?: DTO.ILanguageDTO[]
) => {
  const isMultiLanguage =
    (Utils.isIDynamicPropertyDTO(dp) && dp.isMultilingual) ||
    (Utils.isICatalogDynamicPropertyDTO(dp) && dp.multilanguage);
  const isDictionary =
    (Utils.isIDynamicPropertyDTO(dp) && dp.isDictionary) ||
    (Utils.isICatalogDynamicPropertyDTO(dp) && dp.dictionary);
  const isMultiValue =
    (Utils.isIDynamicPropertyDTO(dp) && dp.isArray) ||
    (Utils.isICatalogDynamicPropertyDTO(dp) && dp.multivalue);

  if (isDictionary && !dp.values) {
    return { ...dp, values: [] };
  } else if (isDictionary) {
    return dp;
  }

  if (isMultiValue && !dp.values) {
    return { ...dp, values: [] };
  } else if (isMultiValue) {
    return dp;
  }

  const needsValuesInitialization =
    !dp.values?.length ||
    (isMultiLanguage &&
      !supportedLanguages?.every((sl) =>
        dp.values?.some(
          (v: any) => (v.languageCode || v.locale) === sl.languageCode
        )
      ));

  const valuesMoreThanLanguages =
    isMultiLanguage &&
    supportedLanguages &&
    dp.values?.length > supportedLanguages.length;

  if (!needsValuesInitialization && !valuesMoreThanLanguages) {
    return dp;
  }

  let newValues;
  if (dp.valueType?.toString() === "Images") {
    newValues = isMultiLanguage
      ? supportedLanguages?.map((languageCode) => {
          const existingValue = dp.values?.find(
            (v: any) => v.languageCode === languageCode.languageCode
          );
          return {
            propertyName: dp.name,
            propertyId: dp.id,
            languageCode: languageCode.languageCode,
            value: existingValue?.value || null,
          };
        })
      : [
          {
            propertyName: dp.name,
            propertyId: dp.id,
            value: dp.values?.[0]?.value || null,
          },
        ];
  } else if (Utils.isICatalogDynamicPropertyDTO(dp)) {
    newValues = isMultiLanguage
      ? supportedLanguages?.map((languageCode) => {
          const existingValue = dp.values?.find(
            (v: any) => v.languageCode === languageCode.languageCode
          );
          return {
            propertyName: dp.name,
            propertyId: dp.id,
            languageCode: languageCode.languageCode,
            value: existingValue?.value || "",
          };
        })
      : [
          {
            propertyName: dp.name,
            propertyId: dp.id,
            value: dp.values?.[0]?.value || "",
          },
        ];
  } else {
    newValues = isMultiLanguage
      ? supportedLanguages?.map((languageCode) => {
          const existingValue = dp.values?.find(
            (v: any) => v.locale === languageCode.languageCode
          );
          return {
            propertyName: dp.name,
            propertyId: dp.id,
            locale: languageCode.languageCode,
            value: existingValue?.value || "",
          };
        })
      : [
          {
            propertyName: dp.name,
            propertyId: dp.id,
            value: dp.values?.[0]?.value || "",
          },
        ];
  }
  return {
    ...dp,
    values: newValues,
  };
};

const processProperties = (
  properties: DTO.ICatalogDynamicPropertyDTO[] | DTO.IDynamicPropertyDTO[],
  resData: {
    languages: DTO.ILanguageDTO[];
    properties: DTO.ICatalogDynamicPropertyDTO[] | DTO.IDynamicPropertyDTO[];
  }
) => {
  const languages = resData?.languages;

  let filteredProperties: Array<
    DTO.ICatalogDynamicPropertyDTO | DTO.IDynamicPropertyDTO
  >;

  if (
    Utils.isIDynamicPropertyDTO(properties[0]) &&
    Utils.isIDynamicPropertyDTO(resData.properties[0])
  )
    filteredProperties = getFilteredStoreProperties(
      properties,
      resData?.properties
    );
  else
    filteredProperties = getFilteredCatalogProperties(
      properties,
      resData?.properties
    );

  const propertiesWithValues = filteredProperties.map((prop) =>
    initializePropertyValues(prop, languages)
  );

  return propertiesWithValues;
};

const getDPLabel = (
  dp: DTO.ICatalogDynamicPropertyDTO | DTO.IDynamicPropertyDTO,
  locale: string
) => {
  return dp.displayNames?.find(
    (dn: any) =>
      dn.locale?.includes(locale) || dn.languageCode?.includes(locale)
  )?.name
    ? dp.displayNames?.find(
        (dn: any) =>
          dn.locale?.includes(locale) || dn.languageCode?.includes(locale)
      )?.name
    : dp.displayNames?.at(0)?.name
      ? dp.displayNames?.at(0)?.name
      : dp.name;
};

export enum DynamicPropertyInitialValuesTypes {
  Catalog = "CatalogValue",
  Store = "StoreValue",
  Category = "CategoryValue",
  ContentItem = "ContentItemValue",
}

const buildTriggerValuesKeyAndValue = (
  triggerValues: TriggerValues["triggerValues"]
) => {
  const initialValues: { [key in DynamicPropertyInitialValuesTypes]?: string } =
    {};

  for (const key in triggerValues) {
    if (triggerValues[key as DynamicPropertyInitialValuesTypes]?.value) {
      initialValues[key as DynamicPropertyInitialValuesTypes] =
        triggerValues[key as DynamicPropertyInitialValuesTypes]?.value;
    }
  }

  return initialValues;
};
/**
 * Extracts an array of keys from the input object where each key's associated value
 * has a defined 'key' property but an undefined 'value' property.
 *
 * @param obj - An object with string keys and values that may contain 'key' and 'value' properties.
 * @returns An array of strings representing the 'key' properties from the input object
 *          where the 'value' property is undefined.
 *
 * @example
 * // Returns 'text' for a short text type
 * const fieldType = getFieldType(DynamicPropertyValueTypes.ShortText);
 * console.log(fieldType); // Output: 'text'
 *
 * @example
 * // Returns 'checkbox' for a boolean type
 * const fieldType = getFieldType(DynamicPropertyValueTypes.Boolean);
 * console.log(fieldType); // Output: 'checkbox'
 */
const getKeyValuesWithOnlyKey = (
  obj: Record<string, { key?: string; value?: string } | undefined>
): string[] => {
  return Object.keys(obj)
    .filter(
      (key) => obj[key]?.key !== undefined && obj[key]?.value === undefined
    )
    .map((key) => obj[key]?.key as string);
};

const filterDP = (
  dynamicProperties: Array<DTO.ICatalogDynamicPropertyDTO>,
  objectType: string
) => {
  return (
    dynamicProperties.filter((prop: any) =>
      objectType === "product"
        ? ["product", "variation"].includes(prop.type?.toLowerCase())
        : prop.type?.toLowerCase() === objectType
    ) ?? []
  );
};

export const DPHelpers: {
  getFieldType: typeof getFieldType;
  processProperties: Function;
  getDPLabel: typeof getDPLabel;
  buildTriggerValuesKeyAndValue: typeof buildTriggerValuesKeyAndValue;
  getKeyValuesWithOnlyKey: typeof getKeyValuesWithOnlyKey;
  getDynamicPropertyObjectType: typeof getDynamicPropertyObjectType;
  buildYupSchema: typeof buildYupSchema;
  createYupSchema: typeof createYupSchema;
  switchDynamicPropertyType: typeof switchDynamicPropertyType;
  filterDP: typeof filterDP;
} = {
  getFieldType,
  processProperties,
  getDPLabel,
  buildTriggerValuesKeyAndValue,
  getKeyValuesWithOnlyKey,
  getDynamicPropertyObjectType,
  buildYupSchema,
  createYupSchema,
  switchDynamicPropertyType,
  filterDP,
};
