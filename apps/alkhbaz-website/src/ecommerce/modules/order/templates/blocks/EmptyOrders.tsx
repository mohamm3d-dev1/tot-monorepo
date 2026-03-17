import { useTranslations } from 'next-intl';

import { Link } from '@navigation';
import { Button, Image } from '@tot/ui';

export const EmptyOrders = () => {
  const t = useTranslations('profile');
  return (
    <div className='h-[calc(100vh-200px)] flex flex-col items-center'>
      <Image
        src='/images/status/emptycart.webp'
        alt='Empty orders'
        className='mt-10'
        width={300}
        height={300}
      />
      <p className='pt-6 pb-4 text-primary text-xl'>{t('emptyOrders')}</p>
      <Button
        aria-label='Continue Shopping'
        className='h-12 w-fit px-[75px] rounded-lg bg-primary text-white font-bold'
        asChild
      >
        <Link href='/list' prefetch={true}>
          {t('shopNow')}
        </Link>
      </Button>
    </div>
  );
};
