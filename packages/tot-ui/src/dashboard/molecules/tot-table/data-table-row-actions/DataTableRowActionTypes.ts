import { LucideIcon } from 'lucide-react';
import { ReactNode } from 'react';

export interface IDataTableAction<TData> {
  icon: string | LucideIcon;
  iconClassName?: string;
  tooltip: string;
  onClick: (obj: TData) => void;
  views: Array<'fast' | 'extra' | { fast: (obj: TData) => ReactNode } | { extra: (obj: TData) => ReactNode }>;
}

export interface IDataTableActionsOptionProps<TData> {
  data: TData;
  actions: Array<IDataTableAction<TData>>;
}
export interface IDataTableActionsProps<TData> {
  data: TData;
  actions: Array<IDataTableAction<TData>>;
  option: 'option1';
}
