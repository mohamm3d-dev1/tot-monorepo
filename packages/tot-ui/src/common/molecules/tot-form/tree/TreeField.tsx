'use client';
import { useState } from 'react';

import { useFormikContext } from 'formik';

import { RadioTree } from './RadioTree';

import { TreeSearch } from './TreeSearch';
import { Options, TreeProps } from './types';
import { CheckboxTree } from './CheckboxTree';
import { useTranslate } from '../../../../hooks';

export const TreeField = ({ name, isMulti, options, grouped, checkAllChild, view = 'expanded', search }: TreeProps) => {
  const { values, setFieldValue } = useFormikContext();
  const [loading, setLoading] = useState(false);
  const [searchData, setSearchData] = useState<Array<Options> | undefined>(options);
  const t = useTranslate('form');
  return (
    <div className="space-y-2">
      {search && (
        <TreeSearch
          onTreeSearch={search.onTreeSearch}
          options={options}
          searchData={searchData}
          setLoading={setLoading}
          setSearchData={setSearchData}
          onTreeReset={search.onTreeReset}
        />
      )}
      <div
        className="max-h-[300px] overflow-auto w-full border-0 mt-3 space-y-2 no-scrollbar [scrollbar-gutter:stable] rounded ps-2"
        style={{ boxShadow: 'rgba(0, 0, 0, 0.35) 0px -15px 36px -28px inset' }}
      >
        {loading ? (
          <p>{t('loading')}</p>
        ) : isMulti ? (
          <>
            {searchData?.map(opt => (
              <CheckboxTree
                key={opt.value}
                options={opt}
                values={(values as any)[name]}
                onChange={(value: any) => setFieldValue(name, value)}
                grouped={grouped}
                checkAllChild={checkAllChild}
                view={view}
              />
            ))}
          </>
        ) : (
          <>
            {searchData?.map(opt => (
              <RadioTree
                key={opt.value}
                options={opt}
                value={(values as any)[name]}
                onChange={(value: any) => setFieldValue(name, value)}
                grouped={grouped}
                view={view}
              />
            ))}
          </>
        )}
      </div>
    </div>
  );
};
