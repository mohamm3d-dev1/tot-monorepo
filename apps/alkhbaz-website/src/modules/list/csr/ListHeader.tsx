'use client';
import { Button, Image, useQueryParams, useLoader } from '@tot/ui';
import { X } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';

import { Breadcrumb, SortDropdown, TagItem } from '@/common';
import { CategoryManager } from '@/ecommerce/modules/category';
import { Link } from '@navigation';
import { GDTO } from '@tot/core';

export const ListHeader = ({
  totalCount,
  categoriesData,
}: {
  totalCount?: number;
  categoriesData?: GDTO.ICategoryConnectionDTO;
}) => {
  const t = useTranslations('list');
  const { getQueryObject, createQueryFromObject, modifyQueryParams } = useQueryParams();
  const { showLoader } = useLoader();
  const filters = getQueryObject().filter?.split(',');
  const BreadcrumbItems = [
    {
      title: t('home'),
      url: '/',
      active: false,
    },
    {
      title: t('products'),
      url: '/list',
      active: true,
    },
  ];
  const locale = useLocale();

  const onRemove = (value: string) => {
    const newFilters = filters.filter((item: string) => item !== value);
    createQueryFromObject({ filter: newFilters.join(',') });
  };

  const sortItems = [
    {
      label: t('priceAsc'),
      value: 'price:asc',
    },
    {
      label: t('priceDesc'),
      value: 'price:desc',
    },
    {
      label: t('dateDesc'),
      value: 'createdDate:desc',
    },
    {
      label: t('dateAsc'),
      value: 'createdDate:asc',
    },
  ];

  return (
    <div className='flex flex-col gap-3 border-b pb-3 border-primary/20'>
      <Breadcrumb linkTag={Link} items={BreadcrumbItems} className='container mt-6' />
      <div className='flex gap-2 md:items-center md:justify-between flex-col md:flex-row'>
        <div className='flex gap-2 items-center'>
          <p className='font-bold text-lg md:text-3xl text-primary'>{t('products')}</p>
          <p className='bg-yellow/40 text-primary text-base py-1 px-2 rounded-lg'>
            {totalCount ?? 0} {t('items')}
          </p>
        </div>
        <SortDropdown
          items={sortItems}
          onSortChange={(value: string) => {
            showLoader();
            createQueryFromObject({ sort: value });
          }}
          selectedSort={
            sortItems?.find((item) => item.value === getQueryObject()?.sort) ?? sortItems.at(2)!
          }
          title={{
            label: `${t('sortBy')}:`,
            className: 'text-nowrap',
          }}
          wrapperClassName='md:hidden'
        />
      </div>
      <div className='w-full md:hidden'>
        <CategoryManager
          locale={locale}
          template={{
            option: 'list',
            variant: {
              option: 'categoryList',
              props: {
                dataSource: categoriesData,
                AccordionFilterProps: {},
                asSheet: {
                  trigger: (
                    <div className='text-xl font-bold border rounded-lg w-full text-primary border-primary/20 py-2 justify-center items-center flex gap-2'>
                      <Image
                        src='/images/list/filter.svg'
                        width={24}
                        height={24}
                        alt='categories'
                      />
                      <p>{t('categoriesFilter')}</p>
                    </div>
                  ),
                },
                params: {
                  take: 1000,
                  level: 3,
                  type: 'full',
                } as any,
              },
            },
          }}
        />
      </div>
      <div className='flex items-center justify-between w-full '>
        {filters?.length > 0 ? (
          <div className='flex gap-4 w-full items-center overflow-x-auto'>
            {filters?.map((item: string, index: number) => {
              const label = item.split('___').at(1) ?? '';
              return (
                <TagItem
                  key={index}
                  tag={{
                    title: label,
                    value: item,
                    className: 'text-nowrap',
                  }}
                  remove={{ src: X, onClick: onRemove }}
                  wrapperClassName='bg-primary/10'
                />
              );
            })}
            <Button
              aria-label='remove all'
              variant='ghost'
              className='text-danger underline p-0 font-bold text-base overflow-visible md:overflow-hidden text-nowrap w-fit'
              onClick={() => {
                showLoader();
                modifyQueryParams('filter');
              }}
            >
              {t('removeAll')}
            </Button>
          </div>
        ) : (
          <div></div>
        )}
        <SortDropdown
          items={sortItems}
          onSortChange={(value: string) => {
            showLoader();
            createQueryFromObject({ sort: value });
          }}
          selectedSort={
            sortItems?.find((item) => item.value === getQueryObject()?.sort) ?? sortItems.at(2)!
          }
          title={{
            label: `${t('sortBy')}:`,
          }}
          wrapperClassName='hidden md:flex'
        />
      </div>
    </div>
  );
};
