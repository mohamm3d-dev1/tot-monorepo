import React, { SetStateAction, Dispatch } from 'react';
import { Search, ListFilterPlus } from 'lucide-react';

import { Options } from './types';
import { Input } from '../../../../common';
import { useTranslate } from '../../../../hooks';

export const TreeSearch = ({
  setLoading,
  setSearchData,
  options,
  onTreeSearch,
  onTreeReset,
  searchData,
}: {
  setLoading: Dispatch<SetStateAction<boolean>>;
  setSearchData: Dispatch<SetStateAction<Options[] | undefined>>;
  options: Options[];
  onTreeSearch: (value: string, listData: Array<Options>, currentData: Array<Options>) => Promise<Array<Options>>;
  onTreeReset?: () => Promise<Array<Options>>;
  searchData: Options[] | undefined;
}) => {
  const t = useTranslate('form');

  const onReset = async () => {
    if (onTreeReset) {
      const data = await onTreeReset();
      setSearchData(data);
    } else {
      setSearchData(options);
    }
  };

  const handleSearch = async (value: string) => {
    setLoading(true);
    let data = options ?? [];
    if (value !== '') {
      data = await onTreeSearch(value, options ?? [], searchData ?? []);
      setSearchData(data);
    } else {
      await onReset();
    }
    setLoading(false);
  };

  return (
    <div className="border border-[#D6D6D7] bg-[#FBFBFB] rounded-xl px-3 mt-3 flex gap-2 items-center">
      <Search size={20} className="text-[#8A8A8A]" />
      <Input
        placeholder={t('searchPlaceholder')}
        className="!border-0 ps-2.5 !bg-transparent focus-visible:!outline-none focus:!outline-none"
        onChange={async e => {
          await handleSearch(e.target.value);
        }}
      />
      <div className="border-s px-3 border-[#DFE2EB]">
        <ListFilterPlus size={20} className="text-[#8A8A8A]" />
      </div>
    </div>
  );
};
