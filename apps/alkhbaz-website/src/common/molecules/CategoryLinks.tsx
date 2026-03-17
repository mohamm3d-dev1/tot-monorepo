'use client';

import { ArrowLeft } from 'lucide-react';
import { GDTO } from '@tot/core';
import { useLoader } from '@tot/ui';

type TCategoryLinksProps = {
  categories: GDTO.ICategoryDTO[];
  linkTag: any;
  wrapperClassName?: string;
  linkProps?: any;
  arrow?: {
    className?: string;
  };
  listPagePath?: string;
  categoryPathType?: 'path' | 'outline' | 'slug' | 'outlineNamed' | 'filterQuery';
};
export const CategoryLinks = ({
  categories,
  linkTag,
  wrapperClassName,
  linkProps,
  arrow,
  listPagePath = '/list',
  categoryPathType = 'filterQuery',
}: TCategoryLinksProps) => {
  const { showLoader } = useLoader();
  const LinkComponent = linkTag || 'a';
  const getCategoryPath = (category: GDTO.ICategoryDTO) => {
    switch (categoryPathType) {
      case 'path':
        return `/${category?.path}`;
      case 'outline':
        return `/${category?.outline}`;
      case 'outlineNamed':
        return `/${category?.id}___${category?.name}`;
      case 'filterQuery':
        return `?filter=${category?.id}___${category?.name}`;
      case 'slug':
      default:
        return `/${category?.slug ?? category?.seoInfo?.semanticUrl}`;
    }
  };
  return (
    <div
      className={`w-full mt-3 lg:max-h-[200px] pe-2 pb-2 max-h-[300px] overflow-y-auto flex flex-col gap-5 [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-primary/20 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-primary ${wrapperClassName}`}
    >
      {categories?.map((category) => (
        <LinkComponent
          key={category?.id}
          href={`${listPagePath}${getCategoryPath(category)}`}
          className='flex justify-between'
          onClick={() => showLoader()}
          {...linkProps}
        >
          <p> {category?.seoInfo?.pageTitle ?? category?.name} </p>
          {arrow && <ArrowLeft className={`ltr:rotate-180 rtl:rotate-0 ${arrow.className}`} />}
        </LinkComponent>
      ))}
    </div>
  );
};
