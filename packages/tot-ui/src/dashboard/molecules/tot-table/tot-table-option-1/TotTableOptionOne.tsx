"use client";
import { CSSProperties } from "react";
import { useLocale } from "next-intl";
import { Column, flexRender } from "@tanstack/react-table";

import { cn } from "../../../../utils";
import { DataTableHeader } from "./data-table-header";
import { DataTableColumns, DataTableProps } from "../data-table-types";
import { Table, TableBody, TableCell, TableRow } from "../../../../common";
import { useTheme } from "next-themes";
import { useTranslate } from "../../../../hooks";

export function TotTableOptionOne<TData>({
  table,
  columnOrder,
  setColumnOrder,
  tableStyle,
}: DataTableProps<TData>) {
  const locale = useLocale();
  const { theme } = useTheme();
  const t = useTranslate("table");
  const getCommonPinningStyles = (
    column: Column<TData>,
    id?: string,
  ): CSSProperties => {
    const isPinned =
      (column.columnDef as DataTableColumns<TData>).sticky ?? false;
    const isLastColumn = column.getIsLastColumn?.("right") ?? false;
    const shouldBeSticky = isPinned || isLastColumn;
    const borderColor = theme === "dark" ? "#353536" : "#d6d6d7";
    return {
      [locale === "ar" ? "left" : "right"]:
        `${column.getAfter(`${locale === "ar" ? "right" : "left"}`)}px`,
      position: shouldBeSticky ? "sticky" : "relative",
      boxSizing: "content-box",
      width: column.getSize(),
      backgroundColor: "inherit",
      borderInlineStart: shouldBeSticky ? `1px solid ${borderColor}` : "none",
      zIndex: shouldBeSticky ? 1 : 0,
      boxShadow: shouldBeSticky
        ? locale === "ar"
          ? `inset -1px 0 0 ${borderColor}`
          : `inset 1px 0 0 ${borderColor}`
        : "",
    };
  };

  return (
    <div className="rounded-md max-h-[45vh] lg:max-h-[55vh] overflow-y-auto w-full">
      {table.getRowModel().rows?.length ? (
        <Table className="max-w-full table-auto">
          <DataTableHeader
            columnOrder={columnOrder}
            setColumnOrder={setColumnOrder}
            table={table}
            getCommonPinningStyles={getCommonPinningStyles}
          />
          <TableBody>
            {table.getRowModel().rows.map((row) => (
              <TableRow
                className={cn(
                  "table-row odd:bg-gray-100 border-transparent even:bg-white hover:bg-gray-200  hover:shadow-[0px_3px_5px_0px_#C3C8D326]",
                  tableStyle === "row" && "border-b-[0.5px] border-gray-300",
                )}
                key={row.id}
                data-state={row.getIsSelected() && "selected"}
              >
                {row.getVisibleCells().map((cell) => {
                  return (
                    <TableCell
                      key={cell.id}
                      className={cn(
                        `table-cell`,
                        tableStyle === "column" &&
                          "border-x-[0.5px] border-gray-300",
                      )}
                      style={{
                        ...getCommonPinningStyles(cell.column, cell.id),
                      }}
                    >
                      <div className="flex">
                        {flexRender(
                          cell.column.columnDef.cell,
                          cell.getContext(),
                        )}
                      </div>
                    </TableCell>
                  );
                })}
              </TableRow>
            ))}
          </TableBody>
        </Table>
      ) : (
        <p>{t("emptyTable")}</p>
      )}
    </div>
  );
}
