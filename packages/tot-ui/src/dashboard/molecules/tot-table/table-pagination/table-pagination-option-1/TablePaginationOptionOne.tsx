"use client";

import { useSearchParams } from "next/navigation";
import { useEffect } from "react";

import { useTranslate } from "../../../../../hooks";
import { GoTo, PageSizeSelect, Paginator } from "../../../../molecules";

import { TableView } from "../../table-view-options";
import { ITablePaginationProps } from "../TablePaginationTypes";

export function TablePaginationOptionOne<TData>({
  table,
  totalCount,
  updatePaginationQuery,
  setTableSettings,
  tableSettings,
}: ITablePaginationProps<TData>) {
  const searchParams = useSearchParams();
  const pageSize = searchParams.get("pageSize") || 10;
  const t = useTranslate("COMP_TablePaginationOptionOne");

  useEffect(() => {
    if (pageSize) table.setPageSize(Number(pageSize));
  }, []);

  return (
    <>
      {totalCount > 10 ? (
        <div className="hidden mt-4 lg:flex items-center justify-between flex-wrap gap-4">
          <div className="flex items-center gap-4">
            <TableView
              option="option1"
              table={table}
              setTableSettings={setTableSettings}
              tableSettings={tableSettings}
            />
            <PageSizeSelect
              sizes={[10, 20, 30, 40, 50]}
              selectedValue={Number(pageSize)}
              onValueChange={(value) => {
                updatePaginationQuery({ pageSize: value });
                table.setPageSize(Number(value));
              }}
            >
              <div className="flex items-center gap-2">
                <p>{t("SHOW")}:</p>
                <p className="bg-gray-200 p-0.5 rounded-sm">{pageSize}</p>
              </div>
            </PageSizeSelect>
          </div>
          <Paginator
            totalCount={totalCount}
            itemsPerPage={Number(pageSize)}
            pageRangeDisplayed={5}
            className="h-[32px] border w-fit px-1 border-gray-300 rounded-md [&_a]:border-0 [&_a]:w-[20px] [&_a]:h-[20px] [&_a]:bg-transparent [&_a]:hover:bg-transparent [&_a]:focus:bg-transparent [&_a]:text-black [&_a]:shadow-none [&_a[aria-current='page']]:text-white [&_a[aria-current='page']]:bg-primary-300 [&_a[aria-current='page']]:hover:bg-primary-300 [&_a[aria-current='page']]:focus:bg-primary-300"
            handlePageChange={(page) => {
              updatePaginationQuery({ page: page.toString() });
            }}
          />
          <GoTo
            onSubmit={(values) => {
              const page = values ? values : "1";
              updatePaginationQuery({ page });
            }}
            name="page"
            label={t("GO_TO_PAGE")}
            placeholder="00"
            inputClassName="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none placeholder:text-center rounded-sm align-middle"
          >
            <p className="p-2 bg-primary">{t("GO_TO")}</p>
          </GoTo>
        </div>
      ) : (
        <div className="flex items-center justify-items-start w-full">
          <TableView
            option="option1"
            table={table}
            setTableSettings={setTableSettings}
            tableSettings={tableSettings}
            className="ml-0"
          />
        </div>
      )}

      {totalCount > 10 ? (
        <div className="flex flex-col lg:hidden gap-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <TableView
                option="option1"
                table={table}
                setTableSettings={setTableSettings}
                tableSettings={tableSettings}
              />
              <PageSizeSelect
                sizes={[10, 20, 30, 40, 50]}
                selectedValue={Number(pageSize)}
                onValueChange={(value) => {
                  updatePaginationQuery({ pageSize: value });
                  table.setPageSize(Number(value));
                }}
              >
                <div className="flex items-center gap-2">
                  <p className="hidden lg:flex">{t("SHOW")}:</p>
                  <p className="bg-gray-200 p-0.5 rounded-sm">{pageSize}</p>
                </div>
              </PageSizeSelect>
            </div>

            <GoTo
              onSubmit={(values) => {
                const page = values ? values : "1";
                updatePaginationQuery({ page });
              }}
              name="page"
              label={t("GO_TO_PAGE")}
              placeholder="00"
              inputClassName="[appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none placeholder:text-center rounded-sm align-middle p-2"
            >
              <p className="p-2 bg-primary">{t("GO_TO")}</p>
            </GoTo>
          </div>
          <Paginator
            totalCount={totalCount}
            itemsPerPage={Number(pageSize)}
            pageRangeDisplayed={5}
            className="h-[32px] border px-1 w-fit border-gray-300 rounded-md [&_a]:border-0 [&_a]:w-[20px] [&_a]:h-[20px] [&_a]:bg-transparent [&_a]:hover:bg-transparent [&_a]:focus:bg-transparent [&_a]:text-black [&_a]:shadow-none [&_a[aria-current='page']]:text-white [&_a[aria-current='page']]:bg-primary-300 [&_a[aria-current='page']]:hover:bg-primary-300 [&_a[aria-current='page']]:focus:bg-primary-300"
            handlePageChange={(page) => {
              updatePaginationQuery({ page: page.toString() });
            }}
          />
        </div>
      ) : (
        <div className="flex items-center justify-items-start w-full">
          <TableView
            option="option1"
            table={table}
            setTableSettings={setTableSettings}
            tableSettings={tableSettings}
            className="ml-0"
          />
        </div>
      )}
    </>
  );
}
