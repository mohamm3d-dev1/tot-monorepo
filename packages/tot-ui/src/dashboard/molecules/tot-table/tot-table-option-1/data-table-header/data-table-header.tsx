"use client";
import React, { CSSProperties, useEffect, useState } from "react";
import { Column, flexRender, Table } from "@tanstack/react-table";

import {
  IconProvider,
  TableHead,
  TableHeader,
  TableRow,
} from "../../../../../common";
import {
  useHandleDataTableHeaderDragDrop,
  useHandleDataTableHeaderResize,
} from "./data-table-header-helpers";
import { DataTableColumns } from "../../data-table-types";

export function DataTableHeader<TData>({
  table,
  columnOrder,
  setColumnOrder,
  getCommonPinningStyles,
}: {
  table: Table<TData>;
  columnOrder: string[];
  setColumnOrder: React.Dispatch<React.SetStateAction<string[]>>;
  getCommonPinningStyles: (column: Column<TData>, id?: string) => CSSProperties;
}) {
  const [isResizing, setIsResizing] = useState(false);

  const { handleResizeStart, handleResizeEnd } =
    useHandleDataTableHeaderResize(setIsResizing);

  const { handleDragStart, handleDragOver, handleDrop } =
    useHandleDataTableHeaderDragDrop(columnOrder, setColumnOrder);

  // Attach event listener globally to handle mouse/touch release
  useEffect(() => {
    window.addEventListener("mouseup", handleResizeEnd);
    window.addEventListener("touchend", handleResizeEnd);

    return () => {
      window.removeEventListener("mouseup", handleResizeEnd);
      window.removeEventListener("touchend", handleResizeEnd);
    };
  }, []);

  return (
    <TableHeader className="bg-white sticky top-0 z-10">
      {table.getHeaderGroups().map((headerGroup) => (
        <TableRow key={headerGroup.id}>
          {headerGroup.headers.map((header) => {
            const column = header.column.columnDef as DataTableColumns<TData>;
            const isDraggable = column.draggable ?? false;
            const isResizable = column.resizable ?? false;
            return (
              <TableHead
                key={header.id}
                draggable={!isResizing && isDraggable} // Disable dragging if resizing
                onDragStart={(e) => {
                  if (isDraggable) handleDragStart(e, header.id);
                }}
                onDragOver={handleDragOver}
                onDrop={(e) => {
                  handleDrop(e, header.id);
                }}
                className={`${isDraggable && "cursor-grab"} border-y-[0.5px] border-gray-300 !bg-white dark:!bg-white ${!isResizing && isDraggable ? "active:cursor-grabbing" : ""}`}
                style={{
                  ...getCommonPinningStyles(header.column, header.id),
                  width: header.getSize(),
                }}
              >
                <div className={`flex items-center gap-2`}>
                  {isDraggable && (
                    <IconProvider
                      icon="/images/table/drag-drop.svg"
                      width={20}
                      height={20}
                      className="shrink-0"
                    />
                  )}

                  {header.isPlaceholder
                    ? null
                    : flexRender(
                        header.column.columnDef.header,
                        header.getContext(),
                      )}
                </div>
                {isResizable && (
                  <div
                    className="absolute right-0 top-0 h-full w-[5px] bg-gray-300 cursor-col-resize hover:bg-primary-300"
                    onMouseDown={(e) =>
                      handleResizeStart(e, header.getResizeHandler())
                    }
                    onTouchStart={(e) =>
                      handleResizeStart(e, header.getResizeHandler())
                    }
                  />
                )}
              </TableHead>
            );
          })}
        </TableRow>
      ))}
    </TableHeader>
  );
}
