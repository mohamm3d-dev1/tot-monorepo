"server only";

import { z } from "zod";
import { CommonSchemas } from "../common-schemas";

const ContentItem = z.object({
  path: z.optional(z.string()),
  outline: z.optional(z.string()),
  parentFolderId: z.optional(z.string()),
  parentFolder: z.optional(z.string()),
  objectType: z.optional(z.string()),
  imageUrl: z.optional(z.string()),
  name: z.optional(z.string()),
  description: z.optional(z.string()),
  id: z.optional(z.string()),
});

const getMenus = z.object({
  storeId: z.string().optional(),
});

const addMenu = z.object({
  name: z.string().min(1),
  language: z.string().optional(),
  storeId: z.string().optional(),
  menuLinks: CommonSchemas.menuLinkItemSchema.array().optional(),
});

const updateMenu = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  language: z.string().optional(),
  storeId: z.string().optional(),
  menuLinks: CommonSchemas.menuLinkItemSchema.array().optional(),
});

const deleteMenu = z.object({
  id: z.string().min(1),
});

const getMenu = z.object({
  id: z.string().min(1),
  storeId: z.string().optional(),
});

const checkMenuName = z.object({
  name: z.string().min(1),
  storeId: z.string().optional(),
});

const searchContentItems = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    objectType: z.optional(z.string()),
    folderId: z.optional(z.string()),
    keyword: z.optional(z.string()),
    languageCode: z.optional(z.string()),
    objectTypes: z.optional(z.array(z.string())),
    objectIds: z.optional(z.array(z.string())),
  })
  .partial()
  .default({ sort: "createdDate:desc" });

const searchListentries = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    objectType: z.optional(z.string()),
    folderId: z.optional(z.string()),
    keyword: z.optional(z.string()),
    languageCode: z.optional(z.string()),
    objectTypes: z.optional(z.array(z.string())),
    objectIds: z.optional(z.array(z.string())),
  })
  .partial()
  .default({ sort: "createdDate:desc" });

const deleteContentItem = z.object({
  id: z.string().min(1),
});

const addContentItem = z.object({
  description: z.string().min(1),
  name: z.string().min(1),
  folderId: z.string().min(1),
  dynamicProperties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
});

const updateContentItem = z.object({
  description: z.optional(z.string()),
  priority: z.optional(z.string()),
  outline: z.optional(z.string()),
  path: z.optional(z.string()),
  folderId: z.string().min(1),
  imageUrl: z.optional(z.string()),
  objectType: z.optional(z.string()),
  dynamicProperties: z.array(CommonSchemas.dynamicPropertySchema).optional(),
  name: z.string().min(1),
  id: z.string().min(1),
  folder: z.optional(ContentItem),
});

const addContentPlaces = z.object({
  description: z.string().min(1),
  name: z.string().min(1),
  folderId: z.string().min(1),
  imageUrl: z.string().optional(),
});

const updateContentPlace = z.object({
  description: z.optional(z.string()),
  outline: z.optional(z.string()),
  path: z.optional(z.string()),
  isFolder: z.boolean().optional(),
  folderId: z.string().min(1),
  imageUrl: z.optional(z.string()),
  objectType: z.optional(z.string()),
  name: z.string().min(1),
  id: z.string().min(1),
  folder: z.optional(ContentItem),
});
const deleteContentPlace = z.object({
  id: z.string().min(1),
});
const searchPlacesListentries = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    objectType: z.optional(z.string()),
    folderId: z.optional(z.string()),
    keyword: z.optional(z.string()),
    languageCode: z.optional(z.string()),
    objectTypes: z.optional(z.array(z.string())),
    objectIds: z.optional(z.array(z.string())),
  })
  .partial()
  .default({ sort: "createdDate:desc" });

const createContentPublication = z.object({
  description: z.optional(z.string()),
  outerId: z.optional(z.string()),
  priority: z.optional(z.number()),
  name: z.string().min(1),
  storeId: z.string().min(1),
  startDate: z.string().optional(),
  dynamicExpression: CommonSchemas.conditionTreeSchema.optional(),
  endDate: z.string().optional(),
  isActive: z.boolean().optional(),
  contentItems: z.optional(z.array(ContentItem)),
  contentPlaces: z.optional(z.array(ContentItem)),
});
const updateContentPublication = z.object({
  description: z.optional(z.string()),
  outerId: z.optional(z.string()),
  priority: z.optional(z.number()),
  name: z.string().min(1),
  storeId: z.string().min(1),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  isActive: z.boolean().optional(),
  dynamicExpression: CommonSchemas.conditionTreeSchema.optional(),
  id: z.string().min(1),
  contentItems: z.optional(z.array(ContentItem)),
  contentPlaces: z.optional(z.array(ContentItem)),
});

const deleteContentPublication = z.object({
  id: z.string().min(1),
});

const searchContentPublications = CommonSchemas.paginationSchema
  .merge(CommonSchemas.responseGroupSchema)
  .extend({
    objectType: z.optional(z.string()),
    folderId: z.optional(z.string()),
    keyword: z.optional(z.string()),
    languageCode: z.optional(z.string()),
    objectTypes: z.optional(z.array(z.string())),
    objectIds: z.optional(z.array(z.string())),
    onlyActive: z.optional(z.boolean()),
    store: z.optional(z.string()),
    toDate: z.optional(z.string()),
    placeName: z.optional(z.string()),
  })
  .partial()
  .default({ sort: "createdDate:desc" });

export const Schema = {
  getMenus,
  addMenu,
  getMenu,
  deleteMenu,
  updateMenu,
  checkMenuName,
  addContentItem,
  searchContentItems,
  deleteContentItem,
  updateContentItem,
  addContentPlaces,
  searchListentries,
  searchPlacesListentries,
  updateContentPlace,
  deleteContentPlace,
  deleteContentPublication,
  createContentPublication,
  updateContentPublication,
  searchContentPublications,
};
