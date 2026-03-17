import { Utils } from '../../../../../utils';

export const emptyFilter = { key: '', value: '' };

/**
 * Merges filter fields from columns with extra global filters
 */
export const mergeFilters = (filtersFromColumns: any, extraFilters: any) => {
  return [...filtersFromColumns, ...extraFilters].filter(Boolean);
};

export const getFiltersFromColumns = (columns: any) =>
  columns
    .flatMap((col: any) => col.filter)
    .filter((filter: any): filter is NonNullable<typeof filter> => Boolean(filter));

/**
 * Processes filters and adds default values from search params
 */
export const processFilters = (filters: any, searchParams: any) => {
  return (
    filters?.map((filter: any) => {
      const filterParamValue = searchParams.get(filter.name);
      let filterValue = '';

      if (filterParamValue) {
        const filtersObjects = Utils.convertQueryParamToObject({ [filter.name]: filterParamValue });
        filterValue = filtersObjects[filter.name] || '';
      }

      return {
        ...filter,
        defaultValue: filterValue,
      };
    }) || []
  );
};

/**
 * Converts processed filters to an object format
 */
export const createFilterObject = (modifiedFilters: any) => {
  return modifiedFilters.reduce(
    (acc: any, filter: any) => {
      if (filter.defaultValue) {
        acc[filter.name] = filter.defaultValue;
      }
      return acc;
    },
    {} as Record<string, any>,
  );
};

/**
 * Converts filter object to array format for form handling
 */
export const convertToFiltersArray = (filterObject: any) => {
  const filtersArray = Object.entries(filterObject).map(([key, value]) => ({
    key,
    value,
  }));

  return filtersArray.length > 0 ? filtersArray : [{ ...emptyFilter }];
};
