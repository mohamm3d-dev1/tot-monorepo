'use client';

import { Drawer, DrawerContent } from '@tot/ui';
import { GlobalSearch } from '../../molecules/GlobalSearch';

export const SearchDrawer = ({
  open,
  setOpen,
  categories,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  categories: React.ReactNode;
}) => {
  return (
    <Drawer open={open} onOpenChange={setOpen}>
      <DrawerContent className='bg-white px-5 rounded-tl-4xl rounded-tr-4xl border border-primary/20 w-full [&>div:first-child]:bg-primary [&>div:first-child]:text-center [&>div:first-child]:mb-4 h-[80dvh] flex flex-col'>
        <GlobalSearch onClose={() => setOpen(false)} categories={categories} />
      </DrawerContent>
    </Drawer>
  );
};
