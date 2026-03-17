import { useEffect, useState } from 'react';

import { Button } from '../../../../common/atoms';
import { Column } from '@tanstack/react-table';
import { IconProvider } from '../../../../common';

export function DataTableColumnHeaderSort<TData>({
  searchParam,
  column,
  createQueryFromObject,
  modifyQueryParams,
}: {
  searchParam: any;
  column: Column<TData>;
  createQueryFromObject: (queryObject: Record<string, any>) => void;
  modifyQueryParams: (key?: string | Array<string>) => void;
}) {
  const sort = searchParam.get('sort');
  const [sortValue, setSortValue] = useState('none');
  useEffect(() => {
    if (sort?.includes(column.id)) {
      if (sort.includes('asc')) {
        setSortValue('asc');
      } else if (sort.includes('desc')) {
        setSortValue('desc');
      } else {
        setSortValue('none');
      }
    }
  }, []);

  const sortHeader = () => {
    if (sortValue === 'none') {
      setSortValue('asc');
      createQueryFromObject({ sort: `${column.id}:asc` });
    } else if (sortValue === 'asc') {
      setSortValue('desc');
      createQueryFromObject({ sort: `${column.id}:desc` });
    } else {
      setSortValue('none');
      modifyQueryParams('sort');
    }
  };

  return (
    <Button
      aria-label="sort"
      size="sm"
      className="h-8 bg-transparent shadow-none hover:bg-transparent focus:bg-transparent active:bg-transparent"
      onClick={sortHeader}
    >
      {sortValue === 'desc' ? (
        <IconProvider icon="/images/table/sort-desc.svg" width={20} height={20} />
      ) : sortValue === 'asc' ? (
        <IconProvider icon="/images/table/sort-asc.svg" width={20} height={20} />
      ) : (
        <IconProvider icon="/images/table/sort.svg" width={20} height={20} />
      )}
    </Button>
  );
}
