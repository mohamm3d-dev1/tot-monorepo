'use client';

import React, { useState } from 'react';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger, cn } from '@tot/ui';

import { FilterItemProps, FilterItem } from '../atoms/FilterItem';

export interface FilterCategory {
  label: string;
  value: string;
  checked: boolean;
  inputClassName?: string;
  labelClassName?: string;
  wrapperClassName?: string;
  options: Array<Omit<FilterItemProps['item'], 'onCheckedChange'>>;
}

interface AccordionFilterProps {
  categories: FilterCategory[];
  wrapperClassName?: string;
  defaultValue?: string;
  accordionItemClassName?: string;
  accordionTriggerClassName?: string;
  accordionContentClassName?: string;
  header?: React.ReactNode;
  onCheckedChange: (value: string) => void;
}

export const AccordionFilter: React.FC<AccordionFilterProps> = ({
  categories,
  wrapperClassName,
  defaultValue = '',
  accordionItemClassName,
  accordionTriggerClassName,
  accordionContentClassName,
  header,
  onCheckedChange,
}) => {
  const [openItem, setOpenItem] = useState<string>(defaultValue);
  return (
    <div className={`flex flex-col gap-3 ${wrapperClassName}`}>
      {header && header}
      <Accordion
        type='single'
        value={openItem}
        onValueChange={setOpenItem}
        defaultValue={defaultValue}
        className='w-full'
      >
        {categories.map((category, index) => {
          const isOpen = openItem === category.value;
          return (
            <AccordionItem
              key={category.value}
              value={category.value}
              className={` ${isOpen ? 'bg-primary/5 shadow-sm rounded' : ''}  ${accordionItemClassName}`}
            >
              {!category.options.length ? (
                <div className='py-5 border-b border-primary/10 ps-[11px]'>
                  <FilterItem
                    key={category.value}
                    item={{
                      label: category.label,
                      value: category.value,
                      checked: category.checked,
                      onCheckedChange: onCheckedChange,
                      inputClassName: category.inputClassName,
                      labelClassName: `${category.labelClassName} font-bold`,
                    }}
                  />
                </div>
              ) : (
                <>
                  <AccordionTrigger
                    className={cn(
                      'text-sm font-medium py-5 hover:no-underline shadow-none! border-b border-primary/10 rounded-none!',
                      isOpen && ' rounded hover:bg-primary/5! ',
                      index === categories.length - 1 && !isOpen && 'border-b-0!',
                      accordionTriggerClassName,
                    )}
                  >
                    <FilterItem
                      key={category.value}
                      item={{
                        label: category.label,
                        value: category.value,
                        checked: category.checked,
                        onCheckedChange: onCheckedChange,
                        inputClassName: category.inputClassName,
                        labelClassName: `${category.labelClassName} font-bold`,
                      }}
                    />
                  </AccordionTrigger>
                  <AccordionContent className={accordionContentClassName}>
                    <div className='flex flex-col gap-3 mb-4 ps-2'>
                      {category.options.map((option, index) => (
                        <FilterItem
                          key={index}
                          item={{
                            label: option.label,
                            value: option.value,
                            checked: option.checked,
                            onCheckedChange: onCheckedChange,
                            inputClassName: `${option.inputClassName}`,
                            labelClassName: option.labelClassName,
                          }}
                        />
                      ))}
                    </div>
                  </AccordionContent>
                </>
              )}
            </AccordionItem>
          );
        })}
      </Accordion>
    </div>
  );
};
