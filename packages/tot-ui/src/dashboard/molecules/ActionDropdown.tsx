"use client";
import React from "react";
import { ChevronDown } from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuTrigger,
} from "../../common/atoms";
import { Button } from "../../common/atoms";
import { IconProvider } from "../../common";

interface IDropDownProps {
  triggerVariant?: "outline" | "default";
  children?: React.ReactNode;
  menuLabel?: string;
  size?: "sm" | "md" | "lg";
  menuContent?: React.ReactNode;
  onClick?: () => void;
}

export const ActionDropdown = (props: IDropDownProps) => {
  const {
    triggerVariant = "outline",
    children,
    menuLabel,
    size,
    menuContent,
    onClick,
  } = props;
  return (
    <DropdownMenu>
      <div className="flex items-center">
        <Button
          aria-label="quick-action"
          variant={triggerVariant}
          className="rounded-e-none border-e-0"
          name="quick-action"
          size={size}
          onClick={onClick}
        >
          {children}
        </Button>
        <Button
          aria-label="dropdown-trigger"
          variant={triggerVariant}
          asChild
          className={`rounded-s-none  px-2 ${triggerVariant === "default" ? "border-s border-white" : ""}`}
          name="dropdown-trigger"
          size={size}
        >
          <DropdownMenuTrigger>
            <IconProvider icon={ChevronDown} />
          </DropdownMenuTrigger>
        </Button>
      </div>

      <DropdownMenuContent
        align="end"
        className="bg-white !border-gray-400 !p-0"
      >
        {menuContent}
      </DropdownMenuContent>
    </DropdownMenu>
  );
};
