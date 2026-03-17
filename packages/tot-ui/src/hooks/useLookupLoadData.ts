"use client";

import { useCallback, useEffect, useState, useMemo } from "react";
import { debounce } from "lodash";
import { InputActionMeta } from "react-select";
import {
  IBaseInitialData,
  IBaseLookupProps,
} from "../common/molecules/tot-form/lookups/lookupTypes";
import { ISelectOption } from "../common";

export const useLookupLoadData = <TSchema, TDTO, TAction extends Function>({
  fetcher,
  filterObject = {} as TSchema,
  transformer,
  responseDTOExtractor,
  keySearch,
  maxItemsDTOExtractor,
  dependencies = [],
}: IBaseLookupProps<TSchema, TDTO, TAction>) => {
  const [state, setState] = useState<IBaseInitialData<TSchema>>(() => {
    return {
      data: [],
      isLoading: false,
      hasMore: false,
      filterObject,
      error: null,
      isMenuOpen: false,
      debounceSearch: "",
    };
  });

  const handleDebounceSearch = useMemo(
    () =>
      debounce((value: string) => {
        setState((prev) => ({ ...prev, debounceSearch: value }));
      }, 500),
    []
  );

  const loadData = useCallback(
    async (isLoadMore = false) => {
      if (state.isLoading) return;
      const isPaginated = !!(state?.filterObject as any)?.take;
      if (isLoadMore && !state.hasMore) {
        return;
      }

      setState((prev) => ({ ...prev, isLoading: true }));

      try {
        const currentSkip = isLoadMore
          ? ((state?.filterObject as any)?.skip ?? 0)
          : 0;
        const currentTake = (state?.filterObject as any)?.take;

        const params = {
          ...filterObject,
          ...(state?.debounceSearch &&
            keySearch && { [keySearch]: state?.debounceSearch }),
          ...(isPaginated ? { skip: currentSkip, take: currentTake } : null),
        };
        const response = await fetcher(params);
        if (response?.serverError || response?.validationErrors) {
          const serverErrorString =
            typeof response?.serverError === "string"
              ? response.serverError
              : undefined;
          const validationErrors = response?.validationErrors ?? undefined;
          setState((p) => ({
            ...p,
            isLoading: false,
            error: {
              serverError: serverErrorString,
              validationErrors: validationErrors,
            },
          }));
          return;
        }

        const items: TDTO[] = responseDTOExtractor(response) ?? [];

        const maxItems = maxItemsDTOExtractor(response);

        const options: ISelectOption[] = items?.map(transformer);

        const nextSkip = isLoadMore ? currentSkip + currentTake : currentTake;
        const reachedMax = nextSkip >= maxItems;
        const noMoreItems = items.length < currentTake;
        const hasMore = isPaginated && !reachedMax && !noMoreItems;

        const newData = isLoadMore ? [...state.data, ...options] : options;

        setState((p) => ({
          ...p,
          data: newData,
          isLoading: false,
          error: null,
          hasMore,
          filterObject: { ...p.filterObject, skip: nextSkip },
        }));
      } catch (error) {
        console.error("Error fetching data:", error);
        setState((p) => ({ ...p, isLoading: false, error: error as any }));
      }
    },
    [
      state.debounceSearch,
      state.isLoading,
      state.hasMore,
      state.filterObject,
      state.data,
      fetcher,
      keySearch,
      transformer,
      responseDTOExtractor,
      maxItemsDTOExtractor,
      filterObject,
    ]
  );

  const handleRetry = useCallback(() => {
    setState((prev) => ({ ...prev, isLoading: true }));
    loadData(false);
  }, [loadData]);

  const loadMore = useCallback(() => {
    if (state.hasMore) {
      loadData(true);
    }
  }, [state.hasMore, loadData]);
  const handleInputChange = useCallback(
    (newValue: string, meta: InputActionMeta) => {
      if (meta.action === "input-change") {
        handleDebounceSearch(newValue);
        if (!state?.isMenuOpen) {
          setState((prev) => ({
            ...prev,
            isMenuOpen: true,
            filterObject: { ...prev.filterObject, skip: 0 },
          }));
        }
      } else if (meta.action === "set-value") {
        handleDebounceSearch("");
        setState((prev) => ({
          ...prev,
          isMenuOpen: true,
          filterObject: { ...prev.filterObject, skip: 0 },
        }));
      }
    },
    [state?.isMenuOpen]
  );

  const handleMenuOpen = useCallback(() => {
    setState((prev) => ({ ...prev, isMenuOpen: true }));
  }, []);

  const handleMenuClose = useCallback(() => {
    setState((prev) => ({ ...prev, isMenuOpen: false }));
  }, []);

  useEffect(() => {
    return () => {
      handleDebounceSearch?.cancel();
    };
  }, [handleDebounceSearch]);

  useEffect(() => {
    loadData(false);
  }, [state?.debounceSearch, ...dependencies]);

  return {
    state,
    handleRetry,
    loadMore,
    handleInputChange,
    handleMenuClose,
    handleMenuOpen,
  };
};
