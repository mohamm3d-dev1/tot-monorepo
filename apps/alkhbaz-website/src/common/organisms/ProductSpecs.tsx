'use client';
import { useState } from 'react';
import { useTranslations } from 'next-intl';

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  cn,
  Image,
  RichHtml,
} from '@tot/ui';
import { GDTO } from '@tot/core';

export const ProductSpecs = ({ product }: { product: GDTO.IProductDTO }) => {
  const [openItem, setOpenItem] = useState<string>('');
  const t = useTranslations('product');
  const ingredients = product?.properties?.find((p) => p.name === 'ingredients')?.value;
  if (!ingredients && !product?.description) return null;

  const items: { value: string; title: React.ReactNode; content?: any }[] = [];

  if (product?.description) {
    items.push({
      value: 'details',
      title: (
        <div className='flex gap-2'>
          <Image src='/images/product/product-details.svg' />
          <p className='font-bold text-lg'>{t('details')}</p>
        </div>
      ),
      content: <RichHtml content={product.description} />,
    });
  }

  if (ingredients) {
    items.push({
      value: 'ingredients',
      title: (
        <div className='flex gap-2'>
          <Image src='/images/product/ingredients.svg' />
          <p className='font-bold text-lg'>{t('ingredients')}</p>
        </div>
      ),
      content: ingredients.split(','),
    });
  }

  return (
    <Accordion
      type='single'
      value={openItem}
      onValueChange={(value) => {
        const isOpen = openItem === value;
        setOpenItem(isOpen ? '' : value);
      }}
      defaultValue='details'
      className='w-full rounded-lg mb-5'
    >
      {items.map((item) => {
        const isOpen = openItem === item.value;
        return (
          <AccordionItem
            key={item.value}
            value={item.value}
            className={`${isOpen ? 'bg-primary/8 shadow-sm rounded' : ''}`}
          >
            <AccordionTrigger
              className={cn(
                'text-sm font-medium py-5 hover:none hover:no-underline border-b border-primary/10 rounded-none!',
                'rounded',
                isOpen ? 'bg-primary/8' : 'bg-light',
              )}
            >
              {item.title}
            </AccordionTrigger>
            <AccordionContent>
              <div className='flex flex-col gap-2 text-primary/80 text-base'>{item.content}</div>
            </AccordionContent>
          </AccordionItem>
        );
      })}
    </Accordion>
  );
};
