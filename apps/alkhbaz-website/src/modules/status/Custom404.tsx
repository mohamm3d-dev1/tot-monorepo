import { useTranslations } from 'next-intl';

import { Link } from '@navigation';
import { Button, Image } from '@tot/ui';

export const Custom404 = () => {
  const t = useTranslations('status');
  return (
    <div className='flex flex-col justify-center items-center gap-4 mt-6 text-black'>
      <Image src='/images/status/404.webp' width={360} height={300} alt='404' className='mb-3' />
      <div className='flex flex-col justify-center items-center gap-4 max-w-[274px] text-center'>
        <h1 className='text-xl'>404</h1>
        <p>{t('notFound')}</p>
        <Button
          aria-label={t('backToHome')}
          asChild
          className='h-12 w-full bg-primary text-white rounded-xl'
        >
          <Link href='/'>{t('backToHome')}</Link>
        </Button>
      </div>
    </div>
  );
};
