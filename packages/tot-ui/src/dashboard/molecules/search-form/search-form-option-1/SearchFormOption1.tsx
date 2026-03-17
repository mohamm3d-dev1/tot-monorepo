"use client";
import React from "react";
import { Search, X } from "lucide-react";

import { Input } from "../../../../common/atoms";
import { ISearchFormOptionProps } from "../SearchFormTypes";
import { useTranslate } from "../../../../hooks";

export const SearchFormOption1 = ({
  wordPropName,
  searchParams,
  onClickEnter,
  onClear,
}: ISearchFormOptionProps) => {
  const t = useTranslate("COMP_SearchFormO1");
  return (
    <div className="border rounded-lg w-full lg:w-fit flex items-center px-2 border-primary-100 bg-gray-100">
      <div className="flex items-center w-full lg:w-fit text-gray-500">
        <Search />
        <Input
          name={wordPropName}
          defaultValue={searchParams.get(wordPropName) ?? undefined}
          placeholder={t("PLACEHOLDER")}
          onKeyDown={(e) => {
            if (e.key === "Enter") {
              onClickEnter &&
                onClickEnter({ [wordPropName]: e.currentTarget.value });
            }
          }}
          className="!h-8 w-full lg:w-[400px] focus:!outline-none !border-0 text-gray-600 focus-visible:ring-0 shadow-none placeholder:text-gray-500 !bg-transparent"
        />
        {searchParams.get(wordPropName) && (
          <X
            className="cursor-pointer"
            onClick={() => {
              onClear && onClear();
            }}
          />
        )}
      </div>
    </div>
  );
};
