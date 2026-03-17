export interface ToolbarOptionProps {
  tableHeader: string;
  totalCount: number;
  wordPropName?: string;
  filterObject?: { [key: string]: any };
  onAddFilter?: () => void;
  onAdd?: () => void;
  listHasFilters?: boolean;
}
export interface ToolbarProps extends ToolbarOptionProps {
  option: 'option1';
}
