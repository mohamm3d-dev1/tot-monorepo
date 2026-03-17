'use client';

import { GDTO } from '@tot/core';
import { useEffect, useMemo, useState, useRef } from 'react';

import { useCategories } from './useCategories';
import { TChildCategories, TGetCategories } from '../types';
import { mapCategoriesToMenuItems, TNavMenu } from '@/ecommerce/modules/menu/lib';

interface IProps {
  params: TGetCategories;
  dataSource?: TNavMenu[];
  childActionFilter: TChildCategories;
}

export const useChildCategories = ({ childActionFilter, params, dataSource }: IProps) => {
  const { getAllCategories, getChildCategoriesData, isLoading } = useCategories();
  const [enrichedCategories, setEnrichedCategories] = useState<any[]>([]);

  const abortControllerRef = useRef<AbortController | null>(null);

  const fetchKey = useMemo(
    () => JSON.stringify({ params, childActionFilter }),
    [params, childActionFilter],
  );

  useEffect(() => {
    if (dataSource) {
      return;
    }

    if (abortControllerRef.current) {
      abortControllerRef.current.abort();
    }

    abortControllerRef.current = new AbortController();
    const signal = abortControllerRef.current.signal;

    const fetchCategories = async () => {
      try {
        const parentCategories = await new Promise<GDTO.ICategoryConnectionDTO>(
          (resolve, reject) => {
            if (signal.aborted) {
              reject(new Error('Aborted'));
              return;
            }

            getAllCategories(params, {
              onSuccess: resolve,
              onServerError: reject,
              onValidationError: reject,
            });
          },
        );

        if (signal.aborted) return;

        const parentItems = parentCategories?.items ?? [];

        if (parentItems.length === 0) {
          if (!signal.aborted) {
            setEnrichedCategories([]);
          }
          return;
        }

        const categoriesWithChildren = await Promise.all(
          parentItems.map(async (category) => {
            if (signal.aborted) {
              return { ...category, children: [] };
            }

            try {
              const childData = await new Promise<any>((resolve, reject) => {
                if (signal.aborted) {
                  reject(new Error('Aborted'));
                  return;
                }

                getChildCategoriesData(
                  { ...childActionFilter, categoryId: category?.id },
                  {
                    onSuccess: resolve,
                    onServerError: reject,
                    onValidationError: reject,
                  },
                );
              });

              return {
                ...category,
                children: childData?.items ?? [],
              };
            } catch (error) {
              if (error instanceof Error && error.message === 'Aborted') {
                return { ...category, children: [] };
              }
              console.error(`Error fetching children for category ${category.id}:`, error);
              return {
                ...category,
                children: [],
              };
            }
          }),
        );

        if (!signal.aborted) {
          setEnrichedCategories(categoriesWithChildren);
        }
      } catch (error) {
        if (error instanceof Error && error.message !== 'Aborted') {
          console.error('Error fetching categories:', error);
        }
        if (!signal.aborted) {
          setEnrichedCategories([]);
        }
      }
    };

    fetchCategories();

    return () => {
      if (abortControllerRef.current) {
        abortControllerRef.current.abort();
      }
    };
  }, [fetchKey, dataSource, getAllCategories, getChildCategoriesData]);
  const items = useMemo(() => {
    const sourceItems = enrichedCategories.length > 0 ? enrichedCategories : [];
    return dataSource ? dataSource : mapCategoriesToMenuItems(sourceItems);
  }, [enrichedCategories, dataSource]);
  return useMemo(
    () => ({
      items,
      isLoading: isLoading,
    }),
    [items, isLoading],
  );
};
