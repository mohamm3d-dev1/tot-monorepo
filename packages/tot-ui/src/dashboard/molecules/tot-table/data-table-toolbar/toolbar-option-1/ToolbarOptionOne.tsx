"use client";

import { ListFilter } from "lucide-react";

import { useQueryParams, useTranslate } from "../../../../../hooks";
import { Button, Badge, IconProvider } from "../../../../../common";

import { ToolbarOptionProps } from "../ToolbarTypes";
import { SearchForm } from "../../../../molecules";

export function ToolbarOptionOne({
  tableHeader,
  totalCount,
  wordPropName = "keyword",
  onAddFilter,
  filterObject,
  onAdd,
  listHasFilters,
}: ToolbarOptionProps) {
  const t = useTranslate("COMP_ToolbarO1");
  const { createQueryFromObject, modifyQueryParams } = useQueryParams();
  const filters = Object.keys(filterObject ?? {}).length;

  return (
    <>
      <div className="hidden lg:flex w-full items-center justify-between relative flex-wrap gap-4">
        <div className="flex gap-2">
          <h1 className="font-semibold text-lg">{tableHeader}</h1>
          <Badge variant="info" className="text-sm rounded-xl !p-1">
            {totalCount}
          </Badge>
        </div>
        <div className="flex items-center gap-4 flex-wrap">
          <SearchForm
            option="option1"
            wordPropName={wordPropName}
            onClear={() => modifyQueryParams(wordPropName)}
            onClickEnter={(params) => {
              createQueryFromObject(params);
            }}
          />
          {onAddFilter && listHasFilters && (
            <Button
              aria-label={t("ADD_FILTER")}
              variant="outline"
              className="items-center gap-2 border-gray-300 hover:!text-white text-black"
              onClick={onAddFilter}
            >
              <ListFilter
                width={20}
                height={20}
                className=" border-gray-300 !text-primary"
              />
              <p>{t("ADD_FILTER")}</p>
              {filters ? (
                <p className="bg-danger-200 text-white rounded-full px-1 text-xs">
                  {filters}
                </p>
              ) : null}
            </Button>
          )}

          {onAdd && (
            <Button aria-label={t("ADD_NEW")} onClick={onAdd}>
              <IconProvider icon="/images/svgs/add-new-icon.svg" />
              <p>{t("ADD_NEW")}</p>
            </Button>
          )}
        </div>
      </div>

      <div className="flex lg:hidden w-full items-center justify-between relative flex-wrap gap-4">
        <div className="flex justify-between items-center w-full">
          <div className="flex gap-2">
            <h1 className="font-semibold text-lg">{tableHeader}</h1>
            <Badge variant="info" className="text-sm rounded-xl !p-1">
              {totalCount}
            </Badge>
          </div>
          <div className="flex lg:hidden gap-4 items-center">
            {onAddFilter && listHasFilters && (
              <Button
                aria-label={t("ADD_FILTER")}
                variant="outline"
                className=" items-center gap-2 border-gray-300 hover:!text-white text-black"
                onClick={onAddFilter}
              >
                <ListFilter
                  width={20}
                  height={20}
                  className=" border-gray-300 !text-primary"
                />
                {filters ? (
                  <p className="bg-danger-200 text-white rounded-full px-1 text-xs">
                    {filters}
                  </p>
                ) : null}
              </Button>
            )}

            {onAdd && (
              <Button aria-label={t("ADD_NEW")} onClick={onAdd}>
                <IconProvider icon="/images/svgs/add-new-icon.svg" />
              </Button>
            )}
          </div>
        </div>
        <SearchForm
          option="option1"
          wordPropName={wordPropName}
          onClear={() => modifyQueryParams(wordPropName)}
          onClickEnter={(params) => {
            createQueryFromObject(params);
          }}
        />
      </div>
    </>
  );
}
