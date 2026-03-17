'use client';
import { Search } from 'lucide-react';
import React, { useState } from 'react';
import { Table } from '@tanstack/react-table';

import { Input, Checkbox, Label } from '../../../../../common';

import { useTranslate } from '../../../../../hooks';

interface ViewOptionsColumnsFilterProps<TData> {
  table: Table<TData>;
}

export function ViewOptionsColumnsFilter<TData>({ table }: ViewOptionsColumnsFilterProps<TData>) {
  const t = useTranslate('COMP_TableViewOptionOne');
  const [columns, setColumns] = useState(
    table.getAllColumns().filter(column => typeof column.accessorFn !== 'undefined' && column.getCanHide()),
  );
  return (
    <>
      <div className="mb-4 flex flex-col">
        <span className="mb-4 text-black text-base">{t('SHOW_COLUMNS')} :</span>
        <span className="border rounded-lg flex items-center px-2 text-gray-600 border-primary-200 ">
          <Search width={18} height={18} />
          <Input
            onChange={e => {
              if (e.target.value === '') {
                setColumns(
                  table
                    .getAllColumns()
                    .filter(column => typeof column.accessorFn !== 'undefined' && column.getCanHide()),
                );
              } else setColumns(columns.filter(column => column.id.includes(e.target.value)));
            }}
            className="!h-8 w-[150px] lg:w-[400px] !border-0 text-gray-600 !bg-transparent focus:!outline-0 focus-visible:ring-0 shadow-none"
            placeholder="Find Column"
          />
        </span>
      </div>
      <div className="grid grid-cols-2 gap-4 px-4">
        {columns.map(column => {
          return (
            <div className="flex gap-2 align-center" key={column.id}>
              <Checkbox
                id={column.id}
                className="capitalize"
                checked={column.getIsVisible()}
                onCheckedChange={value => {
                  table.setColumnVisibility(old => {
                    return {
                      ...old,
                      [column.id]: !!value,
                    };
                  });
                }}
              />
              <Label htmlFor={column.id} className="flex items-center text-black">
                {column.id}
              </Label>
            </div>
          );
        })}
      </div>
    </>
  );
}
