'use client';

import { useState } from 'react';
import { Link } from '@navigation';
import { Eye } from 'lucide-react';
import { useLocale, useTranslations } from 'next-intl';
import { Button } from '@tot/ui';
import { CareerFormModal } from './CareerFormModal';

export const CarerrItemFooter = ({ linkUrl }: { linkUrl: string }) => {
  const t = useTranslations('careers');
  const [open, setOpen] = useState(false);
  const locale = useLocale();
  const onSubmit = async (values: any, formikHelpers: any) => {};

  return (
    <div className='flex items-center w-full gap-2 mt-auto'>
      <Button
        onClick={() => setOpen(true)}
        aria-label='apply now'
        className='bg-primary text-white h-full w-full py-2 rounded-lg text-[1rem] flex items-center justify-center font-bold'
      >
        {t('applyNow')}
      </Button>
      <Link
        href={linkUrl}
        prefetch={true}
        className='flex items-center justify-center p-2 rounded-lg bg-white border-[0.6px] border-solid border-primary/40'
      >
        <Eye className='size-6 text-primary' />
      </Link>
      <CareerFormModal open={open} setOpen={setOpen} onSubmit={onSubmit} t={t} locale={locale} />
    </div>
  );
};
