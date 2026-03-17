import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { Button } from '@tot/ui';
import { CareerFormModal } from '../CareerFormModal';
import { Link } from '@navigation';

export const CareerDetailFooter = () => {
  const t = useTranslations('careers');
  const [open, setOpen] = useState(false);
  const locale = useLocale();
  const onSubmit = async (values: any, formikHelpers: any) => {};
  return (
    <div className='flex items-center gap-4 justify-center mt-4'>
      <Button
        aria-label='apply now'
        className='w-full md:w-fit md:min-w-56  md:px-[83px] h-auto py-2 text-md rounded-lg bg-primary text-white hover:bg-primary/80 flex justify-center'
        onClick={() => setOpen(true)}
      >
        {t('applyNow')}
      </Button>
      <Link
        href={'/careers'}
        className='w-full md:w-fit md:min-w-56 md:px-[60px] h-auto py-2 text-md border border-primary text-primary rounded-lg hover:bg-white hover:text-primary flex justify-center'
        prefetch={true}
      >
        {t('return')}
      </Link>
      <CareerFormModal open={open} setOpen={setOpen} onSubmit={onSubmit} t={t} locale={locale} />
    </div>
  );
};
