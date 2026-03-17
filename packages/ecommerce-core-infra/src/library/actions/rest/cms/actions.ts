"use server";

import { revalidatePath } from "next/cache";
import { client } from "../client";
import { Schema } from "./schema";
import { DTO } from "../../../../rest";

export const getMenus = client
  .metadata({ module: "CMS", action: "getMenus" })
  .inputSchema(Schema.getMenus)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.cmsService?.searchMenus(parsedInput.storeId);
  });

export const addMenu = client
  .metadata({ module: "CMS", action: "addMenu" })
  .inputSchema(Schema.addMenu)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { storeId, ...rest } = parsedInput;
    const response = await _context.cmsService?.addMenu(
      rest as DTO.IMenuDTO,
      storeId
    );
    if (response?.data) {
      revalidatePath("/menu/list");
    }
    return response;
  });

export const updateMenu = client
  .metadata({ module: "CMS", action: "updateMenu" })
  .inputSchema(Schema.updateMenu)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { storeId, ...rest } = parsedInput;
    const response = await _context.cmsService?.updateMenu(
      rest as DTO.IMenuDTO,
      storeId
    );
    if (response?.data) {
      revalidatePath("/menu/list");
    }
    return response;
  });

export const deleteMenu = client
  .metadata({ module: "CMS", action: "deleteMenu" })
  .inputSchema(Schema.deleteMenu)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    const response = await _context.cmsService?.deleteMenu(id);
    if (response?.data) {
      revalidatePath("/menu/list");
    }
    return response;
  });

export const checkMenuName = client
  .metadata({ module: "CMS", action: "checkMenuName" })
  .inputSchema(Schema.checkMenuName)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { storeId, name } = parsedInput;
    return await _context.cmsService?.checkMenuName(name, storeId);
  });

export const getMenu = client
  .metadata({ module: "CMS", action: "getMenu" })
  .inputSchema(Schema.getMenu)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { storeId, id } = parsedInput;
    return await _context.cmsService?.getMenu(id, storeId);
  });

export const searchContentItems = client
  .metadata({ module: "CMS", action: "searchContentItems" })
  .inputSchema(Schema.searchContentItems)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.cmsService?.searchContentItems(parsedInput);
  });

export const searchListentries = client
  .metadata({ module: "CMS", action: "searchListentries" })
  .inputSchema(Schema.searchListentries)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.cmsService?.searchListentries(parsedInput);
  });

export const addContentItem = client
  .metadata({ module: "CMS", action: "addContentItem" })
  .inputSchema(Schema.addContentItem)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.cmsService?.addContentItem(parsedInput as any);
  });

export const updateContentItem = client
  .metadata({ module: "CMS", action: "updateContentItem" })
  .inputSchema(Schema.updateContentItem)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.cmsService?.updateContentItem(parsedInput as any);
  });

export const deleteContentItem = client
  .metadata({ module: "CMS", action: "deleteContentItem" })
  .inputSchema(Schema.deleteContentItem)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    return await _context.cmsService?.deleteContentItem(id);
  });

export const addContentPlaces = client
  .metadata({ module: "CMS", action: "addContentPlaces" })
  .inputSchema(Schema.addContentPlaces)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.cmsService?.addContentPlaces(parsedInput as any);
  });
export const updateContentPlaces = client
  .metadata({ module: "CMS", action: "updateContentPlaces" })
  .inputSchema(Schema.updateContentPlace)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.cmsService?.updateContentPlaces(parsedInput as any);
  });

export const deleteContentPlace = client
  .metadata({ module: "CMS", action: "deleteContentPlace" })
  .inputSchema(Schema.deleteContentPlace)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    return await _context.cmsService?.deleteContentPlace(id);
  });

export const searchPlacesListentries = client
  .metadata({ module: "CMS", action: "searchPlacesListentries" })
  .inputSchema(Schema.searchPlacesListentries)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.cmsService?.searchContentPlacesListentries(
      parsedInput
    );
  });

export const createContentPublication = client
  .metadata({ module: "CMS", action: "createContentPublication" })
  .inputSchema(Schema.createContentPublication)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.cmsService?.createContentPublication(
      parsedInput as any
    );
  });

export const updateContentPublication = client
  .metadata({ module: "CMS", action: "updateContentPublication" })
  .inputSchema(Schema.updateContentPublication)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.cmsService?.updateContentPublication(
      parsedInput as any
    );
  });

export const deleteContentPublication = client
  .metadata({ module: "CMS", action: "deleteContentPublication" })
  .inputSchema(Schema.deleteContentPublication)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    return await _context.cmsService?.deleteContentPublications(id);
  });

export const searchContentPublication = client
  .metadata({ module: "CMS", action: "searchContentPublication" })
  .inputSchema(Schema.searchContentPublications)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.cmsService?.searchContentPublication(parsedInput);
  });
