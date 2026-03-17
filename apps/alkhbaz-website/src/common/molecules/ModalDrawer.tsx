import React from 'react';

import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerFooter } from '@tot/ui';
import { GetComponentProps } from '@/helpers/types-utils';

export interface IModalDrawer {
  header: {
    content: React.ReactNode;
    props: GetComponentProps<typeof DrawerHeader>;
  };
  content: {
    content: React.ReactNode;
    props: GetComponentProps<typeof DrawerContent>;
  };
  footer?: {
    content: React.ReactNode;
    props: GetComponentProps<typeof DrawerFooter>;
  };
  trigger?: {
    content: React.ReactNode;
    props: GetComponentProps<typeof DrawerTrigger>;
  };
  wrapperProps?: GetComponentProps<typeof Drawer>;
}

export const ModalDrawer = ({ header, content, footer, trigger, wrapperProps }: IModalDrawer) => {
  const hasFooter = !!footer;

  return (
    <Drawer {...wrapperProps}>
      {trigger && <DrawerTrigger {...trigger.props}>{trigger.content}</DrawerTrigger>}
      <DrawerContent
        {...content.props}
        className={`bg-white w-full px-5 rounded-tl-4xl rounded-tr-4xl border border-primary/20 [&>button]:hidden ${hasFooter ? 'flex flex-col' : ''} ${content.props.className || ''}`}
      >
        <DrawerHeader
          {...header.props}
          className={`${hasFooter ? 'shrink-0' : ''} flex flex-row justify-between items-center border-b pb-2 ${header.props.className || ''}`}
        >
          {header.content}
        </DrawerHeader>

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
          <DrawerFooter
            {...footer.props}
            className={`shrink-0 p-0 pt-2 ${footer.props.className || ''}`}
          >
            {footer.content}
          </DrawerFooter>
        )}
      </DrawerContent>
    </Drawer>
  );
};
