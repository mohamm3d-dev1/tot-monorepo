'server only';

import { z } from 'zod';
import { CommonSchemas } from '../common-schemas';
import { Models } from '../../../../rest';

const searchDictionaryItems = z.object({
  propertyId: z.string().min(1),
  objectType: z.string().optional(),
  type: z.enum(['store', 'catalog']),
});
const createDictionaryItems = z.object({
  propertyId: z.string(),
  objectType: z.string().optional(),
  type: z.enum(['store', 'catalog']),
  data: z.array(
    z.object({
      id: z.string().optional(),
      propertyId: z.string().optional(),
      displayNames: z.array(CommonSchemas.dynamicPropertyDisplayNameSchema).optional(),
      name: z.string().optional(),
      alias: z.string().optional(),
      localizedValues: z.array(CommonSchemas.dynamicPropertyDisplayNameSchema).optional(),
    }),
  ),
});

const dpCatalogAndStore = z.object({
  name: z.string(),
  isRequired: z.boolean().optional(),
  isDictionary: z.boolean().optional(),
  catalogId: z.string().optional(),
  isArray: z.boolean().optional(),
  isMultilingual: z.boolean().optional(),
  multilanguage: z.boolean().optional(),
  multivalue: z.boolean().optional(),
  required: z.boolean().optional(),
  dictionary: z.boolean().optional(),
  valueType: z.nativeEnum(Models.DynamicPropertyValueTypes),
  displayOrder: z.number().optional(),
  values: z.array(CommonSchemas.dynamicPropertyValueSchema),
  attributes: z.array(CommonSchemas.dynamicPropertyAttributeSchema).optional(),
  displayNames: z.array(CommonSchemas.dynamicPropertyDisplayNameSchema).optional(),
  validationRule: z
    .object({
      id: z.string().optional(),
      isUnique: z.boolean().optional(),
      charCountMin: z.number().optional(),
      charCountMax: z.any().optional(),
      propertyId: z.string().optional(),
    })
    .optional(),
  validationRules: z
    .array(
      z.object({
        id: z.string().optional(),
        isUnique: z.boolean().optional(),
        charCountMin: z.number().optional(),
        charCountMax: z.any().optional(),
        propertyId: z.string().optional(),
      }),
    )
    .optional(),
  id: z.string().optional(),
  description: z.string().optional(),
  type: z.enum(['Catalog', 'Category', 'Product', 'Variation']).optional(),
  objectType: z.nativeEnum(Models.DynamicPropertyTypes).optional(),
});

const deleteDictionaryItem = z.object({
  propertyId: z.string().optional(),
  objectType: z.string().optional(),
  dictionaryId: z.string().min(1),
  type: z.enum(['store', 'catalog']),
});

const searchCatalogDictionaryItems = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    propertyIds: CommonSchemas.stringArrayTransformer,
    catalogIds: CommonSchemas.stringArrayTransformer,
    objectType: z.string().min(1),
    objectTypes: CommonSchemas.stringArrayTransformer,
    objectIds: CommonSchemas.stringArrayTransformer,
    keyword: z.string().min(1),
    searchPhrase: z.string().min(1),
    languageCode: z.string().min(1),
  })
  .partial();

const searchDynamicProperties = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    objectType: z.string().min(1),
    objectTypes: CommonSchemas.stringArrayTransformer,
    objectIds: CommonSchemas.stringArrayTransformer,
    keyword: z.string().min(1),
    searchPhrase: z.string().min(1),
    languageCode: z.string().min(1),
  })
  .partial();

const deleteDynamicProperty = z.object({
  propertyId: z.string().min(1),
  objectType: z.string().min(1).optional(),
  type: z.enum(['store', 'catalog']),
});

const getNewDynamicProperty = z.object({
  id: z.string().min(1),
  type: z.enum(['store', 'catalog']),
});

const updateDynamicProperty = z.object({
  type: z.enum(['store', 'catalog']),
  data: dpCatalogAndStore,
});

const createDynamicProperty = z.object({
  data: dpCatalogAndStore,
  type: z.enum(['store', 'catalog']),
});
const getLanguagesForDynamicProperties = z.object({ type: z.enum(['store', 'catalog']), id: z.string().optional() });
export const Schema = {
  searchDictionaryItems,
  searchCatalogDictionaryItems,
  searchDynamicProperties,
  deleteDynamicProperty,
  updateDynamicProperty,
  createDynamicProperty,
  deleteDictionaryItem,
  createDictionaryItems,
  getLanguagesForDynamicProperties,
  getNewDynamicProperty,
};
