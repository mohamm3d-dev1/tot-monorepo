import { BulkActionOptionOne } from "./bulk-actions-option-1";
import { IBulkActionsProviderProps } from "./BulkActionsTypes";

export function BulkActionsProvider<TData>({
  option,
  table,
  actions,
  totalCount,
}: IBulkActionsProviderProps<TData>) {
  switch (option) {
    case "option1":
      return (
        <BulkActionOptionOne
          totalCount={totalCount}
          table={table}
          actions={actions}
        />
      );
    default:
      return (
        <BulkActionOptionOne
          totalCount={totalCount}
          table={table}
          actions={actions}
        />
      );
  }
}
