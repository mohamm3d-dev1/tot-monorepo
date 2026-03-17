import { Link } from '@navigation';
import { Button, Image } from '@tot/ui';
import { useTranslations } from 'next-intl';

export const EmptyWishlist = () => {
  const t = useTranslations('profile');
  return (
    <div className='flex flex-col items-center'>
      <Image src='/images/status/fav.webp' width={300} height={300} />
      <p className='my-4 text-xl'>{t('emptyWishlist')}</p>
      <Button
        aria-label='Continue Shopping'
        className='h-12 w-fit px-[75px] font-bold rounded-lg bg-primary text-white'
        radius='full'
        asChild
      >
        <Link href='/' prefetch={true}>
          {t('backToHome')}
        </Link>
      </Button>
    </div>
  );
};
