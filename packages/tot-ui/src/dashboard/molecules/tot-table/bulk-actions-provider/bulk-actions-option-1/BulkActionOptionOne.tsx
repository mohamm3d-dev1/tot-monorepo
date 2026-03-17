"use client";
import React from "react";

import { BulkActionsDropdown } from "./BulkActionsDropdown";
import { IBulkActionsOptionProps } from "../BulkActionsTypes";
import { useTranslate } from "../../../../../hooks";

export function BulkActionOptionOne<TData>({
  table,
  totalCount,
  actions,
}: IBulkActionsOptionProps<TData>) {
  const t = useTranslate("COMP_BulkActions");
  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center gap-1">
        <p>{t("YOU_HAVE_SELECTED")}</p>
        <p className="text-primary-300 font-medium">
          “{table.getSelectedRowModel().rows.length}”
        </p>
        <p>
          {t("ROWS")} “{totalCount}”.
        </p>
      </div>
      <div className="flex items-center gap-2">
        <p
          className="text-primary-300 cursor-pointer underline"
          onClick={() => table.resetRowSelection()}
        >
          {t("CLEAR_SELECTION")}
        </p>
        {actions && <BulkActionsDropdown table={table} actions={actions} />}
      </div>
    </div>
  );
}
