"use client";
import React from "react";
import { useSearchParams } from "next/navigation";

import { SearchFormOption1 } from "./search-form-option-1";
import { ISearchFormProps } from "./SearchFormTypes";

export const SearchForm = ({
  wordPropName,
  option,
  onClear,
  onClickEnter,
}: ISearchFormProps) => {
  const searchParams = useSearchParams();

  switch (option) {
    case "option1":
      return (
        <SearchFormOption1
          onClear={onClear}
          wordPropName={wordPropName}
          onClickEnter={onClickEnter}
          searchParams={searchParams}
        />
      );
    default:
      return (
        <SearchFormOption1
          onClear={onClear}
          wordPropName={wordPropName}
          onClickEnter={onClickEnter}
          searchParams={searchParams}
        />
      );
  }
};
