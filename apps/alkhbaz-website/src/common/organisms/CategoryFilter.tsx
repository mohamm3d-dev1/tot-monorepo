'use client';
import { GDTO } from '@tot/core';
import { Image, useQueryParams, useLoader } from '@tot/ui';
import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';
import React, { useMemo } from 'react';

import { AccordionFilter, Offcanvas } from '@/common';
import { GetComponentProps } from '@/helpers';

export type CategoryFilterSheet = {
  trigger: React.ReactNode;
  className?: string;
};

export type CategoryFilterProps = {
  items: GDTO.ICategoryDTO[];
  asSheet?: CategoryFilterSheet;
  locale?: string;
  sheetProps?: Partial<GetComponentProps<typeof Offcanvas>>;
  AccordionFilterProps?: Partial<GetComponentProps<typeof AccordionFilter>>;
};
export const CategoryFilter = ({
  items,
  asSheet,
  locale,
  AccordionFilterProps,
  sheetProps,
}: CategoryFilterProps) => {
  const t = useTranslations('list');
  const [open, setOpen] = React.useState(false);
  const { createQueryFromObject, getQueryObject } = useQueryParams();
  const { showLoader } = useLoader();
  const handleFilterChange = (item: string) => {
    showLoader();
    const filters = getQueryObject()?.filter?.split(',') ?? [];

    const newFilters = filters?.includes(item)
      ? filters?.filter((f: string) => f !== item)
      : [...filters, item];

    createQueryFromObject({ filter: newFilters, skip: 0, take: 12 });
  };

  const modifiedItems = useMemo(() => {
    return items?.map((cat) => ({
      label: cat.seoInfo?.pageTitle ?? cat?.name,
      value: `${cat?.id}___${cat.name}`,
      checked: getQueryObject()?.filter?.includes(`${cat?.id}___${cat.name}`),
      options: (cat?.childCategories ?? []).map((child) => ({
        label: child.seoInfo?.pageTitle ?? child?.name,
        value: `${child?.id}___${child.name}`,
        checked: getQueryObject()?.filter?.includes(`${child?.id}___${child.name}`),
      })),
    }));
  }, [items, getQueryObject]);

  const content = (
    <AccordionFilter
      categories={modifiedItems}
      wrapperClassName='bg-white p-3 rounded-xl border border-primary/10'
      accordionTriggerClassName='hover:bg-gray-50 px-3 rounded-lg'
      accordionContentClassName='pb-0 border-b border-primary/10'
      onCheckedChange={handleFilterChange}
      header={
        <div className='text-xl font-bold border-b  text-primary border-primary/10 py-3 justify-center items-center flex gap-2'>
          <Image src='/images/list/filter.svg' width={24} height={24} alt='categories' />
          <p>{t('categoriesFilter')}</p>
        </div>
      }
      {...AccordionFilterProps}
    />
  );

  if (asSheet) {
    return (
      <Offcanvas
        wrapperProps={{
          open: open,
          onOpenChange: setOpen,
        }}
        trigger={{
          content: asSheet?.trigger,
          props: {
            className: 'w-full',
          },
        }}
        header={{
          content: (
            <div className='flex items-center justify-between w-full'>
              <div className='text-sm font-bold text-primary justify-start items-center flex gap-2'>
                <Image src='/images/list/filter.svg' width={24} height={24} alt='categories' />
                <p>{t('categoriesFilter')}</p>
              </div>
              <X onClick={() => setOpen(false)} />
            </div>
          ),
          props: {
            className: 'border-b py-3 border-primary/10',
          },
        }}
        content={{
          content: (
            <AccordionFilter
              categories={modifiedItems}
              wrapperClassName='bg-white border-primary/10'
              accordionTriggerClassName='px-3 rounded-lg'
              accordionContentClassName='pb-0 border-b border-primary/10'
              onCheckedChange={handleFilterChange}
              {...AccordionFilterProps}
            />
          ),
          props: {
            side: 'left',
            className: `py-5 ${locale === 'ar' ? 'rtl' : 'ltr'} w-[80%]`,
          },
        }}
        {...sheetProps}
      />
    );
  }

  return content;
};
