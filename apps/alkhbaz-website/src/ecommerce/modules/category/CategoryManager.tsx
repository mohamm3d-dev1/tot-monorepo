'use client';

import { memo } from 'react';
import { CategoryFactory } from './CategoryFactory';
import { CategoryFactoryConfiguration, CategoryManagerProps, useCategories } from './lib';

function CategoryManagerComponent({ template, locale }: CategoryManagerProps) {
  const {
    option: templateOption,
    variant: { option: variantOption, props: variantProps },
  } = template;
  const { getAllCategories, isLoading } = useCategories();
  const enhancedProps: CategoryFactoryConfiguration['variant']['props'] = {
    ...variantProps,
    getAllCategories,
    isLoading,
    locale,
  };

  return (
    <CategoryFactory
      config={
        {
          option: templateOption,
          variant: {
            option: variantOption,
            props: enhancedProps,
          },
        } as CategoryFactoryConfiguration
      }
    />
  );
}

export const CategoryManager = memo(CategoryManagerComponent);
