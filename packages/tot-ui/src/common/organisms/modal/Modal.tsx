import React from 'react';
import { IResponsiveDrawer } from '../../../ecommerce/components';
import { X } from 'lucide-react';
import { Drawer, DrawerTrigger, DrawerContent, DrawerHeader, DrawerTitle, DrawerFooter, DrawerClose } from '../../atoms';

export const Modal = ({ header, content, footer, trigger, ...rest }: IResponsiveDrawer) => {
  return (
    <Drawer {...rest}>
      <DrawerTrigger asChild>{trigger}</DrawerTrigger>
      <DrawerContent className="mt-0 p-4 pb-0 bg-secondary !rounded-t-3xl overflow-hidden [&_div.mx-auto]:mt-0 [&_div.mx-auto]:bg-primary/33">
        <DrawerHeader className="border-b border-gray-300 flex justify-between items-center px-0 py-4">
          <DrawerTitle>{header}</DrawerTitle>
          <DrawerClose asChild>
            <X />
          </DrawerClose>
        </DrawerHeader>
        <div className="flex-1 max-h-[400px] min-h-[400px] overflow-y-auto py-4">{content}</div>
        <DrawerFooter className="flex-row gap-4 w-full py-6 px-4 border-t border-gray-300 bg-secondary">
          {footer}
        </DrawerFooter>
      </DrawerContent>
    </Drawer>
  );
};
