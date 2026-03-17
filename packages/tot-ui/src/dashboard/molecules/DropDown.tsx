'use client';
import React from 'react';
import {
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuLabel,
  DropdownMenuRadioGroup,
  DropdownMenuRadioItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '../../common/atoms';
import { ChevronDown } from 'lucide-react';
import { IconProvider } from '../../common';
interface IDropDownProps {
  triggerVariant?: 'outline' | 'default';
  triggerText?: string;
  menuLabel?: string;
}
export const DropDown = (props: IDropDownProps) => {
  const { triggerVariant = 'outline', triggerText, menuLabel } = props;
  const [position, setPosition] = React.useState('bottom');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant={triggerVariant} aria-label="Open dropdown">
          {triggerText}
          <IconProvider icon={ChevronDown} />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="bg-white p-4">
        <DropdownMenuLabel>{menuLabel}</DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuRadioGroup value={position} onValueChange={setPosition}>
          <DropdownMenuRadioItem value="top">Top</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="bottom">Bottom</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="right">Right</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
