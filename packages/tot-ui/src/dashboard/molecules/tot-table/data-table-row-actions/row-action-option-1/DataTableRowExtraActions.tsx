"use client";

import {
  IconProvider,
  Button,
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "../../../../../common";
import { EllipsisVertical } from "lucide-react";
import { IDataTableActionsOptionProps } from "../DataTableRowActionTypes";
import { useTranslate } from "../../../../../hooks";
import { ComposedTooltip } from "../../../ComposedTooltip";

export function DataTableRowExtraActions<TData>({
  actions,
  data,
}: IDataTableActionsOptionProps<TData>) {
  const t = useTranslate("COMP_RowActionsO1");
  if (actions.length === 0) return null;
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button
          aria-label="extra-actions"
          variant="ghost"
          className="!size-8 !text-gray-600 hover:bg-primary-100 hover:text-primary-300 !p-0"
        >
          <EllipsisVertical />
        </Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent className="border-gray-300 min-w-[3rem]!">
        <DropdownMenuGroup>
          {actions.map((action, index) => {
            return (
              <DropdownMenuItem key={index}>
                <ComposedTooltip
                  trigger={
                    action.views.some((view) => typeof view === "string") ? (
                      <Button
                        aria-label="action"
                        key={index}
                        variant="ghost"
                        className="w-full !text-gray-600 hover:bg-primary-100 hover:text-primary-300 !p-0"
                        onClick={() => {
                          if (action.onClick) action.onClick(data);
                        }}
                      >
                        <IconProvider
                          icon={action.icon}
                          className={action.iconClassName}
                        />
                      </Button>
                    ) : action.views.some(
                        (view) =>
                          typeof view === "object" && (view as any).extra,
                      ) ? (
                      (action.views.find(
                        (view) =>
                          typeof view === "object" && (view as any).extra,
                      ) as any)!.extra(data)
                    ) : (
                      (action.views.find(
                        (view) =>
                          typeof view === "object" && (view as any).fast,
                      ) as any)!.fast(data)
                    )
                  }
                  content={action.tooltip}
                />
              </DropdownMenuItem>
            );
          })}
        </DropdownMenuGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
