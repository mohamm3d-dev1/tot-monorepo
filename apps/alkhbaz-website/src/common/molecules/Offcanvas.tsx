'use client';
import React from 'react';
import { Sheet, SheetContent, SheetFooter, SheetHeader, SheetTitle, SheetTrigger } from '@tot/ui';
import { GetComponentProps } from '@/helpers/types-utils';

export interface IOffcanvas {
  header: {
    content: React.ReactNode;
    props: GetComponentProps<typeof SheetHeader>;
  };
  content: {
    content: React.ReactNode;
    props: GetComponentProps<typeof SheetContent>;
  };
  footer?: {
    content: React.ReactNode;
    props: GetComponentProps<typeof SheetFooter>;
  };
  trigger?: {
    content: React.ReactNode;
    props: GetComponentProps<typeof SheetTrigger>;
  };
  wrapperProps?: Partial<GetComponentProps<typeof Sheet>>;
}

export const Offcanvas = ({ header, content, footer, trigger, wrapperProps }: IOffcanvas) => {
  const hasFooter = !!footer;

  return (
    <Sheet {...wrapperProps}>
      {trigger && <SheetTrigger {...trigger.props}>{trigger.content}</SheetTrigger>}
      <SheetContent
        {...content.props}
        className={`bg-white w-[40%] xl:w-[30%]  [&>button]:hidden ${hasFooter ? 'flex flex-col' : ''} ${content.props.className || ''}`}
      >
        <SheetHeader
          {...header.props}
          className={`${hasFooter ? 'shrink-0' : ''} flex flex-row justify-between items-center ${header.props.className || ''}`}
        >
          <SheetTitle></SheetTitle>
          {header.content}
        </SheetHeader>

        <div
          className={
            hasFooter
              ? 'flex-1 overflow-auto [&::-webkit-scrollbar]:w-[5px] [&::-webkit-scrollbar-track]:rounded-full [&::-webkit-scrollbar-track]:bg-primary/20 [&::-webkit-scrollbar-thumb]:rounded-full [&::-webkit-scrollbar-thumb]:bg-primary'
              : ''
          }
        >
          {content.content}
        </div>

        {footer && (
          <SheetFooter
            {...footer.props}
            className={`shrink-0 pt-2 ${footer.props.className || ''}`}
          >
            {footer.content}
          </SheetFooter>
        )}
      </SheetContent>
    </Sheet>
  );
};
