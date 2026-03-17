'use client';

import { useCallback, useEffect, useState } from 'react';
import { GDTO } from '@tot/core';
import { SafeActionCallbacks } from '@/ecommerce/shared';
import { TGetCategories, TParamCategories } from '../types';

type TCategoriesProvider = {
  actionFilter: TParamCategories;
  dataSource?: GDTO.ICategoryConnectionDTO;
  getAllCategories: (
    params: TGetCategories,
    callbacks?: SafeActionCallbacks<GDTO.ICategoryConnectionDTO, unknown> | undefined,
  ) => Promise<any>;
};
export const useCategoriesProvider = ({
  actionFilter,
  getAllCategories,
  dataSource,
}: TCategoriesProvider) => {
  const [categories, setCategories] = useState<GDTO.ICategoryConnectionDTO>();

  const getCategoriesData = useCallback(async () => {
    if (!dataSource) {
      await getAllCategories(actionFilter, {
        onSuccess(data) {
          setCategories(data);
        },
      });
    }
  }, [getAllCategories, actionFilter, dataSource]);
  useEffect(() => {
    getCategoriesData();
  }, [getCategoriesData]);

  return {
    categories,
  };
};
