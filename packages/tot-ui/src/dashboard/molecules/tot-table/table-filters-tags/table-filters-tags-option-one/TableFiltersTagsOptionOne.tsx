"use client";
import React from "react";
import { X } from "lucide-react";

import { Button } from "../../../../../common/atoms";
import { useTranslate } from "../../../../../hooks";

interface TableFiltersTagsOptionOneProps {
  filterObject?: { [key: string]: any };
  modifyQueryParams: (key?: string) => void;
}

export const TableFiltersTagsOptionOne = ({
  filterObject,
  modifyQueryParams,
}: TableFiltersTagsOptionOneProps) => {
  const t = useTranslate("table");
  return (
    Object.keys(filterObject ?? {}).length > 0 && (
      <div className="flex items-center justify-between border-y border-gray-300 py-3 flex-wrap">
        <div className="flex gap-3 flex-wrap">
          {Object.entries(filterObject ?? {}).map(([key, value]) => (
            <div
              key={key}
              className="flex items-center gap-2 px-2 rounded bg-primary-200 text-info-200 border border-info-200"
            >
              <p className="text-sm">
                {key} :{" "}
                {typeof value === "string" ? value : (value as any)["key"]}
              </p>
              <Button
                variant="ghost"
                aria-label="remove filter"
                className="px-1"
                onClick={() => modifyQueryParams(key)}
              >
                <X className="border rounded-full border-info-200" size={15} />
              </Button>
            </div>
          ))}
        </div>
        <Button
          variant="ghost"
          aria-label={t("resetFilters")}
          className="underline text-primary-300"
          onClick={() => {
            modifyQueryParams();
          }}
        >
          {t("resetFilters")}
        </Button>
      </div>
    )
  );
};
