'use client';

import { useCallback, useEffect, useMemo, useRef, useState } from 'react';

import { GDTO } from '@tot/core';

import { CategoryComponentProps, TGetCategories } from '../../lib';
import { CategoriesFilterSkeleton, CategoryFilter } from '@/common';
import { GetComponentProps } from '@/helpers';

type CategoryListProps = CategoryComponentProps &
  Omit<GetComponentProps<typeof CategoryFilter>, 'items'> & {
    dataSource?: GDTO.ICategoryConnectionDTO;
    params: TGetCategories;
    isSelfFetch?: boolean;
  };

export const CategoryList = ({
  getAllCategories,
  isLoading,
  dataSource,
  locale,
  isSelfFetch,
  params,
  ...rest
}: CategoryListProps) => {
  const [categories, setCategories] = useState<GDTO.ICategoryConnectionDTO>();
  const hasFetchedRef = useRef(false);

  const getCategorysData = useCallback(async () => {
    await getAllCategories(params, {
      onSuccess(data) {
        setCategories(data);
      },
    });
  }, [getAllCategories, params]);

  useEffect(() => {
    if (isSelfFetch) {
      hasFetchedRef.current = true;
      getCategorysData();
    }
  }, [isSelfFetch]);
  const items = dataSource?.items ?? categories?.items;
  const topLevelCategories = useMemo(() => {
    return items?.filter((item) => item.level === 1);
  }, [items]);

  if (isLoading) {
    return <CategoriesFilterSkeleton />;
  }

  return <CategoryFilter locale={locale} items={topLevelCategories ?? []} {...rest} />;
};
