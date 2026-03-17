'use client';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../../../../common/atoms';

import { ChevronDown } from 'lucide-react';

import { IBulkActionsDropdown } from '../BulkActionsTypes';
import { useTranslate } from '../../../../../hooks';
import { IconProvider } from '../../../../../common';

export function BulkActionsDropdown<TData>({ table, actions }: IBulkActionsDropdown<TData>) {
  const t = useTranslate('COMP_BulkActions');
  const buildLabel = (label: any) => {
    const labelType = typeof label;
    switch (labelType) {
      case 'string':
        return label;
      case 'object':
        return (
          <>
            {label.icon && <IconProvider icon={label.icon} />}
            {label.text}
          </>
        );
      default:
        return label;
    }
  };

  const selectRows = table.getSelectedRowModel().rows.map(row => row.original);
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button aria-label={t('BULK_ACTIONS')} variant="outline">
          <p>{t('BULK_ACTIONS')}</p>
          <ChevronDown />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>{t('BULK_ACTIONS')}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuGroup>
          {actions.map((action, index) => (
            <DropdownMenuItem key={index}>
              <Button
                aria-label={t('BULK_ACTIONS')}
                onClick={() => action.onClick(selectRows)}
                className="flex items-center gap-2 justify-center w-full"
                variant="ghost"
              >
                {buildLabel(action.label)}
              </Button>
            </DropdownMenuItem>
          ))}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
