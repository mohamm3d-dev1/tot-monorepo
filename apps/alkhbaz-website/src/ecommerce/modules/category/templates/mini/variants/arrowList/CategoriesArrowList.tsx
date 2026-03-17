'use client';

import React, { useCallback, useEffect, useState } from 'react';

import { GDTO } from '@tot/core';
import { Link } from '@navigation';
import { CategoryComponentProps, TParamCategories } from '@/ecommerce/modules/category/lib';

import { CategoriesListSkeleton, CategoryLinks } from '@/common';
import { GetComponentProps } from '@/helpers';

type ICategoriesArrowListProps = CategoryComponentProps &
  Partial<Omit<GetComponentProps<typeof CategoryLinks>, 'categories'>> & {
    actionFilter: TParamCategories;
    dataSource?: GDTO.ICategoryConnectionDTO;
    isSelfFetch?: boolean;
  };
export const CategoriesArrowList = ({
  actionFilter,
  getAllCategories,
  isLoading,
  locale,
  isSelfFetch,
  dataSource,
  ...rest
}: ICategoriesArrowListProps) => {
  const [categories, setCategories] = useState<GDTO.ICategoryConnectionDTO>();

  const getCategoriesData = useCallback(async () => {
    await getAllCategories(actionFilter, {
      onSuccess(data) {
        setCategories(data);
      },
    });
  }, [getAllCategories, actionFilter]);

  useEffect(() => {
    if (isSelfFetch) {
      getCategoriesData();
    }
  }, [getCategoriesData, isSelfFetch]);

  return (
    <React.Fragment>
      {isLoading ? (
        <CategoriesListSkeleton />
      ) : (
        <CategoryLinks
          linkTag={Link}
          categories={dataSource?.items ?? categories?.items ?? []}
          arrow={{}}
          {...rest}
        />
      )}
    </React.Fragment>
  );
};
