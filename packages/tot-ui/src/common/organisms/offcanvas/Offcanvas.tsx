'use client';
import React from 'react';
import { useLocale } from 'next-intl';
import { IResponsiveDrawer } from '../../../ecommerce/components';
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '../../atoms';

export const Offcanvas = ({ header, content, footer, trigger, ...rest }: IResponsiveDrawer) => {
  const locale = useLocale();
  return (
    <Sheet {...rest}>
      <SheetTrigger asChild>{trigger}</SheetTrigger>
      <SheetContent
        side={locale === 'ar' ? 'left' : 'right'}
        className="w-[377px] p-4 bg-secondary [&_button.absolute]:!top-8 [&_button.absolute]:opacity-100 [&_button.absolute]:focus-visible:!ring-0 [&_button.absolute]:focus:!ring-0 [&_button.absolute]:focus:!ring-offset-0"
      >
        <SheetHeader className="border-b border-gray-300 pt-3 pb-4">
          <SheetTitle>{header}</SheetTitle>
        </SheetHeader>
        <div className="overflow-y-auto flex-1 py-4 max-h-[calc(70vh)]">{content}</div>
        <SheetFooter className="flex-row gap-4 absolute w-full bottom-0 left-0 py-6 px-4 border-t border-gray-300 bg-secondary shadow-[0px_-4px_10px_0px_#261D4B26]">
          {footer}
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
