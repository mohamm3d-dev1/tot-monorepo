'use client';
import { useTranslations } from 'next-intl';

import { Button, useQueryParams, useLoader } from '@tot/ui';
import { SearchForm } from '@/common/molecules/SearchForm';

export const GlobalSearch = ({
  onClose,
  categories,
}: {
  onClose: () => void;
  categories?: React.ReactNode;
}) => {
  const t = useTranslations('search');
  const { createQueryFromObject } = useQueryParams();
  const { showLoader } = useLoader();

  const onSearch = (value: string) => {
    showLoader();
    onClose();
    createQueryFromObject({ keyword: value }, '/list');
  };

  return (
    <div className='pb-6 bg-white'>
      <SearchForm
        input={{
          onSearch: onSearch,
          searchKeyword: 'keyword',
          placeholder: t('placeholder'),
          errorMessage: t('searchError'),
          className: 'outline-none h-full',
        }}
        wrapperClassName='border-primary/40! px-7'
        icon={{
          src: '/images/navbar/icons/search-light.svg',
        }}
        formId='global-search'
      />
      <div className='flex flex-col mt-4 pb-2'>
        <p className='text-lg font-bold text-[#05001A]'>{t('sugg')}</p>
        {categories}
      </div>
      <div className='w-full fixed bottom-0 left-0 gap-4 p-3'>
        <div className='flex border-t-[0.5px] border-[#00000033] pt-4 gap-4'>
          <Button
            className={`bg-primary w-[60%] h-10 hover:bg-[#4d4375] px-6 transition-all font-bold text-xs lg:text-base rounded-lg text-white`}
            aria-label={t('submit')}
            type='submit'
            form='global-search'
          >
            {t('submit')}
          </Button>
          <Button
            className={`bg-white w-[40%] h-10 hover:bg-[#d3d0dc] px-6 transition-all font-bold text-xs lg:text-base border border-[#2114521A] shadow-none rounded-lg text-primary`}
            aria-label={t('cancel')}
            onClick={onClose}
          >
            {t('cancel')}
          </Button>
        </div>
      </div>
    </div>
  );
};
