'use client';

import {
  FooterNavSection,
  FooterNavSectionProps,
} from '@/common/organisms/footer/FooterNavSection';

import { GDTO } from '@tot/core';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { CategoryComponentProps, TGetCategories } from '@/ecommerce/modules/category/lib';
import { CategoriesFooterSectionSkeleton } from '@/common';

export type TCategoryFooter = CategoryComponentProps &
  Omit<FooterNavSectionProps, 'section'> & {
    params: TGetCategories;
    dataSource?: GDTO.ICategoryConnectionDTO;
    title: string;
    isSelfFetch?: boolean;
  };

export const CategoryFooter = ({
  getAllCategories,
  title,
  isSelfFetch,
  isLoading,
  isLastSection,
  dataSource,
  params,
  ...rest
}: TCategoryFooter) => {
  const [categories, setCategories] = useState<GDTO.ICategoryConnectionDTO>();
  const getCategoriesData = useCallback(async () => {
    await getAllCategories(params, {
      onSuccess(data) {
        setCategories(data);
      },
    });
  }, [getAllCategories, params]);

  useEffect(() => {
    if (isSelfFetch) {
      getCategoriesData();
    }
  }, [getCategoriesData, isSelfFetch]);

  const section = useMemo(() => {
    const itemsData = dataSource?.items ?? categories?.items;

    return {
      title: 'Categories',
      links:
        itemsData?.map((item) => ({
          label: item?.seoInfo?.pageTitle ?? item?.name ?? '',
          url: `/list?filter=${item?.id}___${item.name}`,
        })) ?? [],
    };
  }, [dataSource, categories]);

  if (isLoading) {
    return <CategoriesFooterSectionSkeleton />;
  }
  return (
    <FooterNavSection section={section} isLastSection={isLastSection} title={title} {...rest} />
  );
};
