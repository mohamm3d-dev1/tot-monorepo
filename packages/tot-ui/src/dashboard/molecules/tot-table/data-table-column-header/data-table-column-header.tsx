'use client';
import { useSearchParams } from 'next/navigation';
import { Column } from '@tanstack/react-table';

import { useQueryParams } from '../../../../hooks';
import { cn } from '../../../../utils';

import { DataTableColumnHeaderSort } from './data-table-column-header-sort';
import { DataTableColumnHeaderSearch } from './data-table-column-header-search';
import { DataTableColumns } from '../data-table-types';

interface DataTableColumnHeaderProps<TData> extends React.HTMLAttributes<HTMLDivElement> {
  column: Column<TData>;
  title: string;
}

export function DataTableColumnHeader<TData>({ column, title, className }: DataTableColumnHeaderProps<TData>) {
  const { createQueryFromObject, modifyQueryParams } = useQueryParams();
  const col = column.columnDef as DataTableColumns<TData>;
  const isSortable = col.sortable ?? false;

  const searchParam = useSearchParams();
  return (
    <div className={cn('flex items-center gap-2 w-fit', className)}>
      <p className="w-full text-nowrap">{title}</p>
      {col.filter && col.filter.length && (
        <DataTableColumnHeaderSearch
          searchParam={searchParam}
          filters={col.filter}
          modifyQueryParams={modifyQueryParams}
          createQueryFromObject={createQueryFromObject}
        />
      )}

      {isSortable && (
        <DataTableColumnHeaderSort
          searchParam={searchParam}
          column={column}
          createQueryFromObject={createQueryFromObject}
          modifyQueryParams={modifyQueryParams}
        />
      )}
    </div>
  );
}
