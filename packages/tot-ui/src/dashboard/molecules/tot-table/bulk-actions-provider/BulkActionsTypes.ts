import { Table } from "@tanstack/react-table";
import { LucideIcon } from "lucide-react";

export interface IBulkActionsDropdown<TData> {
  table: Table<TData>;
  actions: Array<IBulkActionsActionsProps<TData>>;
}

export interface IBulkActionsActionsProps<TData> {
  label: string | React.ReactNode | { icon: LucideIcon; text: string };
  onClick: (selectRows: Array<TData>) => void;
}

export interface IBulkActionsOptionProps<TData> {
  table: Table<TData>;
  totalCount: number;
  actions?: Array<IBulkActionsActionsProps<TData>>;
}

export interface IBulkActionsProviderProps<TData>
  extends IBulkActionsOptionProps<TData> {
  option: "option1";
}
