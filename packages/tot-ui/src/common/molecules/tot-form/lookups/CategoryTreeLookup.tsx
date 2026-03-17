'use client';

import { useEffect, useState } from 'react';
import { useFormikContext } from 'formik';

import { Actions } from '@tot/core';

import { AccordionTreeField } from '../tree/AccordionTreeField';
import { TreeProps } from '../tree/types';
import { ExtendedOptions, transformToTreeStructure } from './helpers';

export const CategoryTreeLookup = (props: Omit<TreeProps, 'options'>) => {
  const [options, setOptions] = useState<Array<ExtendedOptions> | undefined>();
  const { values, setFieldValue, getFieldMeta } = useFormikContext();
  const catalogId = (values as any)?.catalogId;
  useEffect(() => {
    const loadData = async () => {
      const {
        data: response,
        serverError,
        validationErrors,
      } = (await Actions.rest.category.searchCategory({
        skip: 0,
        take: 1000,
        responseGroup: 'none',
        sort: 'parentId:asc',
        catalogIds: (values as any)?.catalogId ? [(values as any)?.catalogId] : undefined,
      })) ?? {};
      if (response?.data) {
        let transformedData = transformToTreeStructure(response.data.items);
        if ((values as any)?.catalogId && options && options.length > 0) setFieldValue(props.name, null);

        setOptions(transformedData);
      }
    };
    loadData();
  }, [catalogId]);

  return (
    <AccordionTreeField key={String(getFieldMeta(props.name).value ?? props.name)} options={options ?? []} {...props} />
  );
};
