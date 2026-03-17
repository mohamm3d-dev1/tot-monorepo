"use server";
import { revalidatePath } from "next/cache";

import { DTO, Models } from '../../../../rest';
import { client } from "../client";
import { Schema } from "./schema";

 
export const searchProductAssociations = client.metadata({module:"Association", action:"searchProductAssociations"}).inputSchema(Schema.searchProductAssociations).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.associationServices?.searchProductAssociations(parsedInput as Models.SearchProductAssociationsFilterInputs);
});


export const addAssociation = client.metadata({module:"Association", action:"addAssociation"}).inputSchema(Schema.addAssociation).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.associationServices?.addAssociation(parsedInput as Partial<DTO.IProductAssociationDTO>);
  if (response?.data) {
    revalidatePath('/products/list');
  }
  return response;
});


export const deleteAssociation = client.metadata({module:"Association", action:"deleteAssociation"}).inputSchema(Schema.deleteAssociation).action(async ({ parsedInput, ctx: { _context } }) => {
  const { id } = parsedInput;
  const response = await _context.associationServices?.deleteAssociation(id);
  if (response?.data) {
    revalidatePath('/products/list');
  }
  return response;
});
