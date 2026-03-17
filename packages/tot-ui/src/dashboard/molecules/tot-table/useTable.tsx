import { useEffect, useMemo, useState } from "react";
import {
  getCoreRowModel,
  getFacetedRowModel,
  getFacetedUniqueValues,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  TableOptions,
  useReactTable,
  VisibilityState,
} from "@tanstack/react-table";
import { IDataTableAction, RowActions } from "../../molecules";
import { Checkbox } from "../../../common";
import { DataTableColumns } from "../../organisms/data-table/data-table-types";
import { usePathname } from "../../../i18n/navigation";
import { useLocalStorage } from "../../../hooks";

export function useTable<TData>({
  columns,
  rowActions,
  data,
  enableSelection = true,
  groupName,
}: {
  columns: Array<DataTableColumns<TData>>;
  data: Array<TData>;
  rowActions?: Array<IDataTableAction<TData>>;
  enableSelection?: boolean;
  groupName?: string;
}) {
  const [rowSelection, setRowSelection] = useState({});
  const pathName = usePathname();

  const selectionColumn = useMemo(
    () =>
      ({
        id: "select-all",
        header: ({ table }) => (
          <Checkbox
            checked={
              table.getIsAllPageRowsSelected() ||
              (table.getIsSomePageRowsSelected() && "indeterminate")
            }
            onCheckedChange={(value) =>
              table.toggleAllPageRowsSelected(!!value)
            }
            aria-label="Select all"
          />
        ),
        cell: ({ row }) => (
          <Checkbox
            checked={row.getIsSelected()}
            onCheckedChange={(value) => row.toggleSelected(!!value)}
            aria-label="Select row"
          />
        ),
        enableSorting: false,
        enableHiding: false,
        size: 80,
      }) as DataTableColumns<TData>,
    []
  );

  const actionsColumn = useMemo(
    () =>
      (rowActions
        ? {
            id: "id",
            size: 200,
            sticky: true,
            enableSorting: false,
            enableHiding: false,
            cell: ({ row }) => (
              <RowActions
                option="option1"
                actions={rowActions}
                data={row.original}
              />
            ),
          }
        : undefined) as DataTableColumns<TData> | undefined,
    [rowActions]
  );

  const initialVisibility = useMemo(
    () =>
      columns.reduce(
        (acc, column) => ({
          ...acc,
          [column.id as string]: column.defaultVisible ?? true,
        }),
        {} as VisibilityState
      ),
    [columns]
  );

  const [tableSettings, setTableSettings] = useLocalStorage<any>(
    pathName,
    {},
    groupName
  );

  const [columnVisibility, setColumnVisibility] = useState<VisibilityState>(
    () => tableSettings?.visibility || initialVisibility
  );

  const newColumns = useMemo(() => {
    return [
      enableSelection && selectionColumn,
      ...columns,
      actionsColumn,
    ].filter((c) => !!c);
  }, [columns, enableSelection, selectionColumn, actionsColumn]);

  const [columnOrder, setColumnOrder] = useState<string[]>(
    () => tableSettings?.columnOrder || newColumns.map((c) => c.id as string)
  );

  useEffect(() => {
    if (Object.keys(tableSettings).length > 0) {
      setTableSettings({
        ...tableSettings,
        visibility: columnVisibility,
        columnOrder,
      });
    }
  }, [columnVisibility, columnOrder]);

  useEffect(() => {
    if (Object.keys(tableSettings).length === 0) {
      setTableSettings({
        ...tableSettings,
        visibility: initialVisibility,
        columnOrder: newColumns.map((c) => c.id as string),
      });
    }
  }, []);

  const tableOptions: TableOptions<TData> = useMemo(
    () => ({
      data,
      columns: newColumns,
      state: {
        columnOrder,
        rowSelection,
        columnVisibility,
      },
      defaultColumn: {
        maxSize: 500,
        minSize: 80,
      },
      columnResizeMode: "onChange",
      enableRowSelection: enableSelection,
      onRowSelectionChange: setRowSelection,
      onColumnOrderChange: setColumnOrder,
      onColumnVisibilityChange: setColumnVisibility,
      getCoreRowModel: getCoreRowModel(),
      getFilteredRowModel: getFilteredRowModel(),
      getPaginationRowModel: getPaginationRowModel(),
      getSortedRowModel: getSortedRowModel(),
      getFacetedRowModel: getFacetedRowModel(),
      getFacetedUniqueValues: getFacetedUniqueValues(),
    }),
    [
      data,
      newColumns,
      columnOrder,
      rowSelection,
      columnVisibility,
      enableSelection,
    ]
  );

  const table = useReactTable(tableOptions);

  return {
    table,
    newColumns,
    columnOrder,
    setColumnOrder,
  };
}
