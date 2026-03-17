import React from 'react';
import { ToolbarProps } from './ToolbarTypes';
import { ToolbarOptionOne } from './toolbar-option-1';

export const Toolbar = ({
  tableHeader,
  filterObject,
  totalCount,
  wordPropName = 'keyword',
  onAddFilter,
  onAdd,
  option,
  listHasFilters,
}: ToolbarProps) => {
  switch (option) {
    case 'option1':
      return (
        <ToolbarOptionOne
          tableHeader={tableHeader}
          filterObject={filterObject}
          totalCount={totalCount}
          wordPropName={wordPropName}
          onAddFilter={onAddFilter}
          onAdd={onAdd}
          listHasFilters={listHasFilters}
        />
      );
    default:
      return (
        <ToolbarOptionOne
          tableHeader={tableHeader}
          filterObject={filterObject}
          totalCount={totalCount}
          wordPropName={wordPropName}
          onAddFilter={onAddFilter}
          onAdd={onAdd}
          listHasFilters={listHasFilters}
        />
      );
  }
};
