'use client';
import { useQueryParams } from '@tot/ui';
import { Loader2, MoveDown } from 'lucide-react';
import React, { useCallback, useEffect, useState } from 'react';

import { ButtonWithIcon } from './ButtonWithIcon';
import { useSearchParams } from 'next/navigation';

export type LoadMoreButtonProps = Partial<React.ComponentProps<typeof ButtonWithIcon>> & {
  totalCount: number;
  itemsPerPage?: number;
  handlePageChange?: (page: number) => void;

  text: string;
};

export const LoadMoreButton = ({
  asLink,
  button,
  icon,
  totalCount,
  itemsPerPage = 12,
  handlePageChange,
  text,
}: LoadMoreButtonProps) => {
  const { createQueryFromObject } = useQueryParams();
  const searchParams = useSearchParams();
  const [loading, setLoading] = useState(false);
  const pageSize = searchParams?.get('pageSize') || itemsPerPage.toString();
  const skip = searchParams?.get('skip') || '0';
  const take = searchParams?.get('take') || pageSize || itemsPerPage.toString();

  const getPaginationValues = useCallback(() => {
    const currentTake = Number(take);
    const remainingItems = totalCount - currentTake;
    const itemsToLoad = Math.min(remainingItems, itemsPerPage);
    const newTake = currentTake + itemsToLoad;
    return { currentTake, remainingItems, itemsToLoad, newTake };
  }, [itemsPerPage, take, totalCount]);

  const handleChange = () => {
    setLoading(true);
    if (handlePageChange) {
      const currentPage = Math.floor(Number(skip) / Number(pageSize)) + 1;
      handlePageChange(currentPage + 1);
    } else {
      createQueryFromObject({
        skip: 0,
        take: getPaginationValues().newTake,
      });
    }
  };

  useEffect(() => {
    const handleLoadeMoreChange = () => {
      if (loading) {
        setLoading(false);
      }
    };

    handleLoadeMoreChange();
  }, [take, skip, pageSize]);

  return getPaginationValues().remainingItems > 0 ? (
    <ButtonWithIcon
      button={{
        'aria-label': text,
        text: text,
        variant: 'ghost',
        className: 'w-fit border border-primary/40 text-primary font-bold rounded-lg p-4!',
        onClick: handleChange,
        disabled: loading,
        ...button,
      }}
      icon={{
        src: loading ? Loader2 : MoveDown,
        className: loading ? 'h-4! w-4! animate-spin' : 'w-4! h-4! text-primary',
        ...icon,
      }}
      asLink={asLink}
    />
  ) : (
    <></>
  );
};
