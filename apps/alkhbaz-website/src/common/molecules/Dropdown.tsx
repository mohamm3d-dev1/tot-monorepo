import React from 'react';
import { DropdownMenu, DropdownMenuContent, DropdownMenuTrigger } from '@tot/ui';

export type DropdownProps = {
  menuProps?: {
    dir?: 'ltr' | 'rtl' | undefined;
    modal?: boolean | undefined;
    open?: boolean | undefined;
    onOpenChange?: ((open: boolean) => void) | undefined;
  };
  dropdownTrigger: React.ReactNode;
  dropdownContent: {
    content: React.ReactNode;
    className?: string | undefined;
    align?: 'center' | 'start' | 'end' | undefined;
  };
};

export const Dropdown = ({ dropdownContent, dropdownTrigger, menuProps }: DropdownProps) => {
  const { content, ...contentRest } = dropdownContent;
  return (
    <DropdownMenu {...menuProps}>
      <DropdownMenuTrigger asChild>{dropdownTrigger}</DropdownMenuTrigger>
      <DropdownMenuContent {...contentRest}>{content}</DropdownMenuContent>
    </DropdownMenu>
  );
};
