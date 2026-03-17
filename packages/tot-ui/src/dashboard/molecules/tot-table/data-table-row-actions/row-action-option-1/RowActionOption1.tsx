"use client";

import { Button, IconProvider } from "../../../../../common";
import { DataTableRowExtraActions } from "./DataTableRowExtraActions";
import { IDataTableActionsOptionProps } from "../DataTableRowActionTypes";
import { ComposedTooltip } from "../../../../molecules";
import { useMediaQuery } from "../../../../../hooks/useMediaQuery";

export function RowActionOption1<TData>(
  props: IDataTableActionsOptionProps<TData>,
) {
  const { data, actions } = props;

  const firstFastActions = actions
    .filter((action) =>
      action.views.some(
        (view) =>
          view === "fast" ||
          (typeof view === "object" &&
            (view as any).fast &&
            (view as any).fast(data) != null),
      ),
    )
    .slice(0, 3);

  const extraActions = actions.filter((action) =>
    action.views.some(
      (view) =>
        view === "extra" ||
        (typeof view === "object" &&
          (view as any).extra &&
          (view as any).extra(data) != null),
    ),
  );
  const moreActions = actions
    .filter((action) =>
      action.views.some(
        (view) =>
          view === "fast" ||
          (typeof view === "object" &&
            (view as any).fast &&
            (view as any).fast(data) != null),
      ),
    )
    .slice(4, actions.length);

  const isTablet = useMediaQuery("(max-width: 768px)");

  return (
    <div className="flex items-center justify-between">
      <div className="flex items-center flex-nowrap gap-2">
        {!isTablet &&
          firstFastActions.map((action, index) => {
            return (
              <ComposedTooltip
                key={index}
                trigger={
                  action.views.some(
                    (view) =>
                      view === "fast" ||
                      (typeof view === "object" && (view as any).fast),
                  ) ? (
                    action.views.some((view) => view === "fast") ? (
                      <Button
                        aria-label="action"
                        variant="ghost"
                        className="!size-8 !text-gray-600 hover:bg-primary-100 hover:text-primary-300 !p-0"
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
                          typeof view === "object" && (view as any).fast,
                      ) ? (
                      (action.views.find(
                        (view) =>
                          typeof view === "object" && (view as any).fast,
                      ) as any)!.fast(data)
                    ) : null
                  ) : null
                }
                content={<p>{action.tooltip}</p>}
              />
            );
          })}
      </div>
      <DataTableRowExtraActions
        actions={[
          ...(isTablet ? firstFastActions : []),
          ...extraActions,
          ...moreActions,
        ]}
        data={data}
      />
    </div>
  );
}
