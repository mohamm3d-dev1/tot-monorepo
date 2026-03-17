'use client';
import { X } from 'lucide-react';
import { useTranslations } from 'next-intl';

import { Modal } from '@/common/molecules';

import { GlobalSearch } from '../../molecules/GlobalSearch';

export const SearchModal = ({
  open,
  setOpen,
  categories,
}: {
  open: boolean;
  setOpen: (open: boolean) => void;
  categories?: React.ReactNode;
}) => {
  const t = useTranslations('search');
  return (
    <Modal
      open={open}
      onOpenChange={setOpen}
      content={{
        content: <GlobalSearch onClose={() => setOpen(false)} categories={categories} />,
        wrapperClassName: 'rounded-lg border-primary/20 right-0',
        className: 'px-0',
      }}
      header={{
        wrapperClassName: 'w-full',
        className: 'w-full',
        content: (
          <div className='flex w-full justify-between items-center'>
            <p className='text-lg text-[#05001A]'>{t('searchHeader')}</p>
            <X onClick={() => setOpen(false)} />
          </div>
        ),
      }}
    />
  );
};
