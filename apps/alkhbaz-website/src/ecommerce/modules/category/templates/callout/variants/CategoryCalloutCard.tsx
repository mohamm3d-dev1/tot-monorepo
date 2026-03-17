'use client';

import React, { useCallback, useEffect, useMemo, useState } from 'react';
import { GDTO } from '@tot/core';
import { CategoryComponentProps, TParamCategories } from '../../../lib';
import {
  ComposedCalloutCardsContainer,
  ComposedCalloutCardsContainerSkeleton,
  ImageCalloutCard,
} from '@/common';
import { GetComponentProps } from '@/helpers';

type ICategoriesArrowListProps = CategoryComponentProps & {
  actionFilter: TParamCategories;
  dataSource?: GDTO.ICategoryConnectionDTO;
  isSelfFetch?: boolean;
  blocks?: {
    ImageCalloutCard: GetComponentProps<typeof ImageCalloutCard>;
    ComposedCalloutCardsContainer: GetComponentProps<typeof ComposedCalloutCardsContainer>;
  };
};

export const CategoryCalloutCard = ({
  actionFilter,
  getAllCategories,
  isLoading,
  locale,
  isSelfFetch,
  dataSource,
  blocks,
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
  const itemsData = dataSource?.items ?? categories?.items;
  const theParentCategory = itemsData?.at(0)?.parent;
  const items = useMemo(() => {
    return itemsData?.map((item) => ({
      image: item?.imgSrc ?? '',
      link: `/list?filter=${item?.id}___${item.name}`,
      text: item?.seoInfo?.pageTitle ?? item?.name ?? '',
      id: item?.name ?? '',
    }));
  }, [itemsData]);

  return (
    <React.Fragment>
      {isLoading ? (
        <ComposedCalloutCardsContainerSkeleton />
      ) : (
        <div className='flex flex-col lg:flex-row gap-2 lg:gap-4 py-4 lg:py-8 container'>
          <div className='lg:w-1/2 h-full'>
            <ImageCalloutCard
              imgSrc={theParentCategory?.imgSrc ?? '/images/no-image.webp'}
              overlayContent={{
                description: {
                  text: theParentCategory?.descriptions?.find(
                    (desc) => desc.descriptionType === 'QuickReview',
                  )?.content,
                },
                actions: {
                  wrapperClassName: 'items-start!',
                  buttons: [
                    {
                      /// FIX: this one
                      text: locale === 'en' ? 'Shop Now' : 'تسوق الآن',
                      url: `/list${theParentCategory ? `?filter=${theParentCategory?.id}___${theParentCategory?.name}` : ''}`,
                    },
                  ],
                },
              }}
              wrapperClassName='h-full!'
              {...blocks?.ImageCalloutCard}
            />
          </div>
          <ComposedCalloutCardsContainer
            items={items ?? []}
            {...blocks?.ComposedCalloutCardsContainer}
          />
        </div>
      )}
    </React.Fragment>
  );
};
