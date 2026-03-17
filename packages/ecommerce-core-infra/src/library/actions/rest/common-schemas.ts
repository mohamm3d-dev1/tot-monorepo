"server only";

import { Models } from "../../../rest";
import { z } from "zod";

const paginationSchema = z.object({
  skip: z.union([z.number(), z.string()]).pipe(z.coerce.number()).default(0),
  take: z.union([z.number(), z.string()]).pipe(z.coerce.number()).default(10),
  sort: z.string(),
});

const responseGroupSchema = z.object({
  responseGroup: z.string(),
});

const conditionTreeSchema: z.ZodType<any> = z.lazy(() =>
  z
    .object({
      all: booleanTransformer.optional(),
      not: booleanTransformer.optional(),
      id: z.string().optional(),
      availableChildren: z.array(z.lazy(() => conditionTreeSchema)).optional(),
      children: z.array(z.lazy(() => conditionTreeSchema)).optional(),
    })
    .catchall(z.any())
);

const address = z.object({
  line1: z.string().optional(),
  phone: z.string().optional(),
  countryName: z.string().optional(),
  postalCode: z.string().optional(),
  email: z.string().optional(),
  city: z.string().optional(),
  addressType: z.string().optional(),
  isDefault: z.boolean().optional(),
});

const booleanTransformer = z
  .union([z.boolean(), z.string(), z.number()])
  .transform((val) => {
    if (val.toString().toLowerCase() === "on") return true;
    if (typeof val === "boolean") return val;
    if (typeof val === "string") return val.toLowerCase() === "true";
    if (typeof val === "number") return val === 1;
    return false;
  });

const dateTransformer = z
  .union([z.number().min(1), z.string().min(1), z.date()])
  .transform((val) => {
    const date = new Date(val);
    if (!date || isNaN(date.getTime())) return date;
    return new Date(date.getFullYear(), date.getMonth(), date.getDate() + 1);
  });

const integerTransformer = z.coerce.number().int().min(1);
const numberTransformer = z.coerce.number().min(1);

const auditableDTOSchema = z.object({
  createdDate: dateTransformer.optional(),
  modifiedDate: dateTransformer.optional(),
  createdBy: z.string().optional(),
  modifiedBy: z.string().optional(),
});

const language = z.object({
  isDefault: z.boolean(),
  languageCode: z.string().min(1),
});

const stringTransformer = z
  .union([dateTransformer, z.number(), z.string()])
  .pipe(z.coerce.string());

const stringArrayTransformer = z
  .string()
  .min(1)
  .transform((value) => value.split(",").map(String))
  .pipe(z.array(z.string()))
  .or(z.array(z.string()).min(1));

const permission = z.object({
  id: z.optional(z.string()),
  name: z.optional(z.string()),
});

const role = z.object({
  id: z.optional(z.string()),
  name: z.optional(z.string()),
});

const productReview = z.object({
  id: z.optional(z.string()),
  content: z.string().optional(),
  reviewType: z.string().optional(),
  languageCode: z.string().optional(),
  isInherited: z.optional(z.boolean()),
});

const categoryDescriptions = z.object({
  id: z.optional(z.string()),
  content: z.string(),
  descriptionType: z.optional(z.string()),
  languageCode: z.optional(z.string()),
  isInherited: z.optional(z.boolean()),
});

const seoInfo = z.object({
  id: z.optional(z.string()),
  name: z.optional(z.string()),
  semanticUrl: z.optional(z.string()),
  pageTitle: z.optional(z.string()),
  isActive: z.optional(z.boolean()),
  storeId: z.optional(z.string()),
  metaDescription: z.optional(z.string()),
  imageAltDescription: z.optional(z.string()),
  metaKeywords: z.optional(z.string()),
  objectId: z.optional(z.string()),
  objectType: z.optional(z.string()),
  languageCode: z.optional(z.string()),
});

const assetSchema = z.object({
  mimeType: z.optional(z.string()),
  size: z.optional(z.number()),
  readableSize: z.optional(z.string()),
  binaryData: z.optional(z.any()),
  relativeUrl: z.optional(z.string()),
  url: z.optional(z.string()),
  description: z.optional(z.string()),
  sortOrder: z.optional(z.number()),
  typeId: z.optional(z.string()),
  group: z.optional(z.string()),
  name: z.optional(z.string()),
  outerId: z.optional(z.string()),
  languageCode: z.optional(z.string()),
  isInherited: z.optional(z.boolean()),
  seoObjectType: z.optional(z.string()),
  seoInfos: z.optional(z.array(seoInfo)),
  id: z.optional(z.string()),
});

const productAssociationSchema = z.object({
  type: z.optional(z.string()),
  quantity: z.optional(z.number()),
  associatedObjectId: z.optional(z.string()),
  associatedObjectType: z.optional(z.string()),
  tags: z.optional(z.array(z.string())),
});

const productSchema = z.object({
  id: z.string().optional(),
  name: z.string().optional(),
  description: z.string().optional(),
  outerId: z.string().optional(),
  code: z.string().optional(),
  priority: z.number().optional(),
  vendor: z.string().optional(),
  taxType: z.string().optional(),
  minQuantity: z.number().optional(),
  maxQuantity: z.number().optional(),
  startDate: dateTransformer.optional(),
  endDate: dateTransformer.optional(),
  catalogId: z.string().optional(),
  categoryId: z.string().optional(),
  isActive: z.boolean().optional(),
  isBuyable: z.boolean().optional(),
  trackInventory: z.boolean().optional(),
  reviews: z.array(productReview).optional(),
  weightUnit: z.string().optional(),
  weight: z.number().optional(),
  measureUnit: z.string().optional(),
  length: stringTransformer.optional(),
  width: stringTransformer.optional(),
  height: stringTransformer.optional(),
  associations: z.array(productAssociationSchema).optional(),
  assets: z.array(assetSchema).optional(),
  images: z.array(assetSchema).optional(),
  seoInfos: z.array(seoInfo).optional(),
  mainProductId: z.string().optional(),
  titularItemId: z.string().optional(),
  seoObjectType: z.string().optional(),
});

const priceSchema = z.object({
  id: z.string().optional(),
  pricelistId: z.string().optional(),
  currency: z.string().optional(),
  productId: z.string().optional(),
  sale: z.number().optional(),
  list: z.number().optional(),
  minQuantity: z.number().optional(),
  startDate: dateTransformer.optional(),
  endDate: dateTransformer.optional(),
  effectiveValue: z.number().optional(),
  outerId: z.string().optional(),
});

const priceListSchema = z.object({
  id: z.string().optional(),
  currency: z.string().optional(),
  name: z.string().optional(),
  description: z.string().optional(),
  languageCode: z.string().optional(),
  priority: z.number().optional(),
  outerId: z.string().optional(),
});

const fulfillmentCenterSchema = z.object({
  id: z.string().optional(),
  name: z.string().optional(),
  description: z.string().optional(),
});

const addressSchema = z.object({
  line1: z.string().optional(),
  line2: z.string().optional(),
  firstName: z.string().optional(),
  lastName: z.string().optional(),
  city: z.string().optional(),
  zip: z.string().optional(),
  countryName: z.string().optional(),
  countryCode: z.string().optional(),
  regionName: z.string().optional(),
  postalCode: z.string().optional(),
  name: z.string().optional(),
  phone: z.string().optional(),
  email: z.string().optional(),
  isDefault: z.boolean().optional(),
  description: z.string().optional(),
  addressType: z.string().optional(),
  id: z.string().optional(),
});

const userSchema = z.object({
  id: z.string().optional(),
  emailConfirmed: z.boolean().optional(),
  isAdministrator: z.boolean().optional(),
  phoneNumberConfirmed: z.boolean().optional(),
  lockoutEnabled: z.boolean().optional(),
  email: z.string().email().optional(),
  roles: z.optional(z.array(role)),
  phoneNumber: z.string().optional(),
  userName: z.string().optional(),
  password: z.string().optional(),
  status: z.string().optional(),
  userType: z.string().optional(),
  memberId: z.string().optional(),
});

// Schema for ICatalogDynamicPropertyDTO
const catalogDynamicPropertySchema = z.object({
  id: z.string(),
  propertyId: z.string(),
  localizedValues: z
    .array(
      z.object({
        languageCode: z.string(),
        value: z.any(),
      })
    )
    .optional(),
  sortOrder: z.number(),
  alias: z.string(),
});

// Schema for IDynamicPropertyDisplayNameDTO
const dynamicPropertyDisplayNameSchema = z.object({
  name: z.string().optional(),
  languageCode: z.string().optional(),
  locale: z.string().optional(),
  value: z.string().optional().nullable(),
});

// Schema for IDynamicPropertyValidationRuleDTO
const dynamicPropertyValidationRuleSchema = z.object({
  id: z.string().optional(),
  isUnique: z.boolean().optional(),
  charCountMin: z.number().optional(),
  charCountMax: z.number().optional(),
  regExp: z.string().optional(),
  propertyId: z.string().optional(),
});

// Schema for IDynamicPropertyValueDTO
const dynamicPropertyValueSchema = z.object({
  propertyName: z.string().optional(),
  propertyId: z.string().optional(),
  languageCode: z.string().optional(),
  alias: z.string().optional(),
  valueType: z.nativeEnum(Models.DynamicPropertyValueTypes).optional(),
  valueId: z.string().optional().nullable(),
  value: z.any().optional(),
  propertyMultivalue: z.boolean().optional(),
  outerId: z.string().optional(),
  isInherited: z.boolean().optional(),
  ObjectType: z.string().optional(),
  ObjectId: z.string().optional(),
  locale: z.string().optional(),
  id: z.string().optional(),
});

// Schema for IDynamicPropertyAttributeDTO
const dynamicPropertyAttributeSchema = z.object({
  id: z.string(),
  propertyId: z.string(),
  displayNames: z.array(dynamicPropertyDisplayNameSchema).optional(),
  name: z.string(),
  value: z.string(),
});

const menuLinkItemSchema = z.object({
  id: z.string().optional(),
  url: z.string().optional(),
  title: z.string().optional(),
  menuLinkListId: z.string().optional(),
  associatedObjectId: z.string().optional(),
  associatedObjectName: z.string().optional(),
  associatedObjectType: z.string().optional(),
  priority: z.number().nonnegative().optional(),
});

// Schema for IDynamicPropertyDTO
const dynamicPropertySchema = z
  .object({
    name: z.string(),
    isRequired: z.boolean().optional(),
    isDictionary: z.boolean().optional(),
    isArray: z.boolean().optional(),
    isMultilingual: z.boolean().optional(),
    valueType: z.nativeEnum(Models.DynamicPropertyValueTypes),
    displayOrder: z.number().optional(),
    type: z.string().optional(),

    values: z.array(dynamicPropertyValueSchema).optional(),
    attributes: z.array(dynamicPropertyAttributeSchema).optional(),
    displayNames: z.array(dynamicPropertyDisplayNameSchema).optional(),
    validationRules: z.array(dynamicPropertyValidationRuleSchema).optional(),
    validationRule: dynamicPropertyValidationRuleSchema.optional(),
    id: z.string(),
    description: z.string().optional(),
    objectType: z.nativeEnum(Models.DynamicPropertyTypes).optional(),
  })
  .catchall(z.any());

const listEntryLinks = z.object({
  catalogId: z.string(),
  listEntryId: z.string(),
  listEntryType: z.string(),
  categoryId: z.optional(z.string()).nullable(),
});

export const CommonSchemas = {
  paginationSchema,
  responseGroupSchema,
  conditionTreeSchema,
  auditableDTOSchema,
  booleanTransformer,
  dateTransformer,
  language,
  address,
  stringArrayTransformer,
  permission,
  role,
  productReview,
  stringTransformer,
  seoInfo,
  assetSchema,
  productAssociationSchema,
  productSchema,
  priceSchema,
  priceListSchema,
  fulfillmentCenterSchema,
  addressSchema,
  userSchema,
  catalogDynamicPropertySchema,
  dynamicPropertyDisplayNameSchema,
  dynamicPropertyValidationRuleSchema,
  dynamicPropertyValueSchema,
  dynamicPropertyAttributeSchema,
  dynamicPropertySchema,
  categoryDescriptions,
  numberTransformer,
  integerTransformer,
  menuLinkItemSchema,
  listEntryLinks,
};
