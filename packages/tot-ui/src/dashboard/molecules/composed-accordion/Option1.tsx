import { ReactNode } from 'react';
import {
  Accordion as AccordionPrimitive,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from '../../../common/atoms';
import { cn } from '../../../utils';

import { IAccordionProps } from './ComposedAccordion.props';
export const Option1 = (props: IAccordionProps) => {
  const { items, className, spaceBetween, collapsible, orientation, type } = props;

  return (
    <AccordionPrimitive
      type={type || 'single'}
      collapsible={collapsible || true}
      orientation={orientation}
      className={`flex flex-col gap-[${spaceBetween}px]`}
    >
      {items.map((item, index) => (
        <AccordionItem key={index} value={index.toString()} className={cn('tot-accordion-item', className)}>
          <AccordionTrigger className="[&[data-state=open]]:bg-primary-200">{item.title}</AccordionTrigger>
          <AccordionContent>{item.content}</AccordionContent>
        </AccordionItem>
      ))}
    </AccordionPrimitive>
  );
};
