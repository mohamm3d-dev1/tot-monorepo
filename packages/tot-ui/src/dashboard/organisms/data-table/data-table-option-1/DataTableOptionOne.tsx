"use client";

import { useSearchParams } from "next/navigation";
import { useState } from "react";

import { Utils } from "../../../../utils";
import { useLocalStorage, useQueryParams } from "../../../../hooks";

import {
  BulkActionsProvider,
  Toolbar,
  Table,
  TablePagination,
  TableGlobalFilter,
  TableFiltersTags,
} from "../../../molecules";
import { DataTableOptionProps } from "../data-table-types";

import { useTable } from "../../../molecules/tot-table/useTable";
import { usePathname } from "../../../../i18n/navigation";

export function DataTableOptionOne<TData>({
  columns,
  data,
  tableHeader,
  filterObject,
  totalCount,
  enableSelection = true,
  bulkActions,
  rowActions,
  wordPropName,
  onAdd,
  tableGroupName,
  extraGlobalFilters,
}: DataTableOptionProps<TData>) {
  const [showFilter, setShowFilter] = useState(false);

  const searchParams = useSearchParams();

  const pathName = usePathname();
  const [tableSettings, setTableSettings] = useLocalStorage<any>(
    pathName,
    {},
    tableGroupName
  );

  const { updatePaginationQuery, createQueryFromObject } = useQueryParams();

  const { table, newColumns, columnOrder, setColumnOrder } = useTable({
    columns,
    data,
    rowActions,
    enableSelection,
    groupName: tableGroupName,
  });

  const listHasFilters = newColumns.some((column) => column.filter);

  let pager = tableSettings?.pager || "bottom";

  return (
    <div className="flex flex-col justify-between flex-1">
      <div className="flex flex-col gap-4 flex-wrap h-full">
        <Toolbar
          tableHeader={tableHeader}
          totalCount={totalCount}
          filterObject={filterObject}
          wordPropName={wordPropName}
          listHasFilters={listHasFilters}
          onAdd={onAdd}
          onAddFilter={() => {
            setShowFilter(!showFilter);
          }}
          option="option1"
        />
        <div>
          <TableFiltersTags option="option1" filterObject={filterObject} />
          {showFilter && (
            <TableGlobalFilter
              option="option1"
              filterObject={filterObject}
              onCancel={() => setShowFilter(false)}
              newColumns={newColumns}
              searchParams={searchParams}
              extraGlobalFilters={extraGlobalFilters}
              onApply={(values) => {
                createQueryFromObject(values);
              }}
            />
          )}
        </div>

        {totalCount > 0 && (pager === "top" || pager === "both") && (
          <TablePagination
            option="option1"
            table={table}
            totalCount={totalCount}
            updatePaginationQuery={updatePaginationQuery}
            setTableSettings={setTableSettings}
            tableSettings={tableSettings}
          />
        )}
        {table.getSelectedRowModel().rows.length ? (
          <BulkActionsProvider
            option="option1"
            table={table}
            totalCount={totalCount}
            actions={bulkActions}
          />
        ) : null}
        <Table
          table={table}
          option="option1"
          columnOrder={columnOrder}
          setColumnOrder={setColumnOrder}
          tableStyle={tableSettings?.style ?? "row"}
        />
      </div>
      {totalCount > 0 && (pager === "bottom" || pager === "both") && (
        <TablePagination
          option="option1"
          table={table}
          totalCount={totalCount}
          updatePaginationQuery={updatePaginationQuery}
          setTableSettings={setTableSettings}
          tableSettings={tableSettings}
        />
      )}
    </div>
  );
}
