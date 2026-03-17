'use client';

import { Table } from '@tanstack/react-table';
import { Settings, X } from 'lucide-react';

import { useTranslate } from '../../../../../hooks';
import {
  IconProvider,
  Dialog,
  Button,
  DialogClose,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from '../../../../../common';
import { ViewOptionsColumnsFilter } from './view-options-columns-filter';
import { ViewOptionsPagerFilter } from './view-options-pager-filter';
import { TableViewOptionOneProps } from '../TableViewTypes';

export function TableViewOptionOne<TData>({
  table,
  setTableSettings,
  tableSettings,
  className,
}: TableViewOptionOneProps<TData>) {
  const t = useTranslate('COMP_TableViewOptionOne');
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button
          aria-label="settings"
          variant="outline"
          size="sm"
          className={`ml-auto hidden lg:flex text-black border-gray-300 w-[32px] h-[32px] ${className}`}
        >
          <IconProvider icon={Settings} width={18} height={18} />
        </Button>
      </DialogTrigger>
      <DialogContent className="w-[500px] p-0 border-gray-300 !rounded-2xl">
        <DialogHeader className="flex justify-between flex-row align-center border-b-[0.5px] w-full border-gray-300 p-3">
          <DialogTitle className="align-middle self-center font-semibold text-lg leading-6 text-black">
            {t('SETTING')}
          </DialogTitle>
          <DialogClose className="mt-0" asChild>
            <Button aria-label="close" variant="ghost" className="!p-0">
              <X className="border rounded-full border-gray-700" width={24} height={24} />
            </Button>
          </DialogClose>
        </DialogHeader>
        <div className="px-4 pt-2 pb-6">
          <ViewOptionsPagerFilter setTableSettings={setTableSettings} tableSettings={tableSettings} />
          <ViewOptionsColumnsFilter table={table} />
        </div>
      </DialogContent>
    </Dialog>
  );
}
