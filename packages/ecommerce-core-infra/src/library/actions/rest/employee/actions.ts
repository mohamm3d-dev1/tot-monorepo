'use server';

import { revalidatePath } from 'next/cache';
import { client } from '../client';
import { Schema } from './schema';
import { Models } from '../../../../rest';

export const searchEmployee = client
  .metadata({module:"Employee", action:"searchEmployee"}).inputSchema(Schema.searchEmployee)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    return await _context.employeeServices?.searchEmployees(parsedInput as Models.SearchEmployeeFilterInputs);
  });

export const addEmployee = client.metadata({module:"Employee", action:"addEmployee"}).inputSchema(Schema.addEmployee).action(async ({ parsedInput, ctx: { _context } }) => {
  const response = await _context.employeeServices?.addEmployee(parsedInput as any);
  if (response?.data) {
    revalidatePath('/employees/list');
  }
  return response;
});

export const updateEmployee = client
  .metadata({module:"Employee", action:"updateEmployee"}).inputSchema(Schema.updateEmployee)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const response = await _context.employeeServices?.updateEmployee(parsedInput as any);
    if (response?.data) {
      revalidatePath('/employees/list');
    }
    return response;
  });

export const deleteEmployee = client
  .metadata({module:"Employee", action:"deleteEmployee"}).inputSchema(Schema.deleteEmployee)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    const response = await _context.employeeServices?.deleteEmployee(id);
    if (response?.data) {
      revalidatePath('/employees/list');
    }
    return response;
  });

export const getEmployeeDetails = client
  .metadata({module:"Employee", action:"getEmployeeDetails"}).inputSchema(Schema.getEmployeeDetails)
  .action(async ({ parsedInput, ctx: { _context } }) => {
    const { id } = parsedInput;
    return await _context.employeeServices?.getEmployeeDetails(id);
  });
