'use server';

import { client } from '../client';
import { Schema } from './schema';

export const searchSetting = client.metadata({module:"Setting", action:"searchSetting"}).inputSchema(Schema.searchSetting).action(async ({ parsedInput, ctx: { _context } }) => {
  return await _context.settingServices?.searchSettings();
});

export const getSetting = client.metadata({module:"Setting", action:"getSetting"}).inputSchema(Schema.getSetting).action(async ({ parsedInput, ctx: { _context } }) => {
  const { name } = parsedInput;
  return await _context.settingServices?.getSetting(name);
});

export const getLanguages = client.metadata({module:"Setting", action:"getLanguages"}).action(async ({ ctx: { _context } }) => {
  return await _context.settingServices?.getLanguages();
});

export const getTaxes = client.metadata({module:"Setting", action:"getTaxes"}).action(async ({ ctx: { _context } }) => {
  return await _context.settingServices?.getTaxes();
});

export const getUserGroups = client.metadata({module:"Setting", action:"getUserGroups"}).action(async ({ ctx: { _context } }) => {
  return await _context.settingServices?.getUserGroups();
});

export const getOrderStatuses = client.metadata({module:"Setting", action:"getOrderStatuses"}).action(async ({ ctx: { _context } }) => {
  return await _context.settingServices?.getOrderStatuses();
});

export const getContactStatuses = client.metadata({module:"Setting", action:"getContactStatuses"}).action(async ({ ctx: { _context } }) => {
  return await _context.settingServices?.getContactStatuses();
});

export const getCountries = client.metadata({module:"Setting", action:"getCountries"}).action(async ({ ctx: { _context } }) => {
  return await _context.settingServices?.getCountries();
});

export const getAccountStatuses = client.metadata({module:"Setting", action:"getAccountStatuses"}).action(async ({ ctx: { _context } }) => {
  return await _context.settingServices?.getAccountStatuses();
});

export const getAccountTypes = client.metadata({module:"Setting", action:"getAccountTypes"}).action(async ({ ctx: { _context } }) => {
  return await _context.settingServices?.getAccountTypes();
});

export const getReviewTypes = client.metadata({module:"Setting", action:"getReviewTypes"}).action(async ({ ctx: { _context } }) => {
  return await _context.settingServices?.getReviewTypes();
});

export const getMeasureUnits = client.metadata({module:"Setting", action:"getMeasureUnits"}).action(async ({ ctx: { _context } }) => {
  return await _context.settingServices?.getMeasureUnits();
});

export const getWeightUnits = client.metadata({module:"Setting", action:"getWeightUnits"}).action(async ({ ctx: { _context } }) => {
  return await _context.settingServices?.getWeightUnits();
});

export const getProductAssociationTypes = client.metadata({module:"Setting", action:"getProductAssociationTypes"}).action(async ({ ctx: { _context } }) => {
  return await _context.settingServices?.getProductAssociationTypes();
});

export const getImageCategories = client.metadata({module:"Setting", action:"getImageCategories"}).action(async ({ ctx: { _context } }) => {
  return await _context.settingServices?.getImageCategories();
});
