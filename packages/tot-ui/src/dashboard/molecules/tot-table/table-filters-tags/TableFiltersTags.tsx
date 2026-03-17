'use client';
import { TableFiltersTagsOptionOne } from './table-filters-tags-option-one/TableFiltersTagsOptionOne';
import { useQueryParams } from '../../../../hooks';

export function TableFiltersTags({
  option,
  filterObject,
}: {
  option: 'option1';
  filterObject?: { [key: string]: string };
}) {
  const { modifyQueryParams } = useQueryParams();

  switch (option) {
    case 'option1':
      return <TableFiltersTagsOptionOne filterObject={filterObject} modifyQueryParams={modifyQueryParams} />;
    default:
      return <TableFiltersTagsOptionOne filterObject={filterObject} modifyQueryParams={modifyQueryParams} />;
  }
}
