"use client";
import React, { memo } from "react";

import { IBaseLookupProps } from "./lookupTypes";
import { FormSelect } from "../form-select";
import { useLookupLoadData } from "../../../../hooks";
import { LookupError } from "./LookupError";
import { validationErrorsMessage } from "./helpers";

const MemoizedFormSelect = memo(FormSelect);

export const BaseLookup = <TSchema, TDTOResponse, TAction extends Function>({
  fetcher,
  dependencies,
  chunkSize,
  keySearch,
  maxItemsDTOExtractor,
  filterObject,
  transformer,
  responseDTOExtractor,
  ...selectProps
}: IBaseLookupProps<TSchema, TDTOResponse, TAction>) => {
  const {
    state,
    handleRetry,
    loadMore,
    handleInputChange,
    handleMenuClose,
    handleMenuOpen,
  } = useLookupLoadData({
    fetcher,
    filterObject,
    transformer,
    responseDTOExtractor,
    keySearch,
    maxItemsDTOExtractor,
    dependencies,
  });
  return (
    <React.Fragment>
      <MemoizedFormSelect
        options={state?.data}
        inputValue={state?.searchValue}
        onInputChange={handleInputChange}
        isLoading={state?.isLoading}
        menuIsOpen={state?.isMenuOpen}
        onMenuOpen={handleMenuOpen}
        onMenuClose={handleMenuClose}
        onMenuScrollToBottom={state?.hasMore ? loadMore : undefined}
        type="select"
        {...selectProps}
      />
      {state?.error && (
        <LookupError
          message={
            validationErrorsMessage(state?.error?.validationErrors) ||
            state?.error?.serverError ||
            "An error occurred while loading data"
          }
          handleRetry={handleRetry}
          isLoading={state?.isLoading}
        />
      )}
    </React.Fragment>
  );
};
