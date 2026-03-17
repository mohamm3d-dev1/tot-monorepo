'use client';
import { useTranslations } from 'next-intl';

import { Link } from '@navigation';
import { Button, Image } from '@tot/ui';
import { GetComponentProps } from '@/helpers';

type TEmptyListProps = {
  image?: GetComponentProps<typeof Image>;
  action?: React.ReactNode;
  label?: string;
};
export const EmptyList = ({ action, image, label }: TEmptyListProps) => {
  const t = useTranslations('list');
  return (
    <div className='flex flex-col items-center gap-6'>
      <Image
        alt='no products'
        src='/images/status/empty-list.webp'
        width={200}
        height={200}
        {...image}
      />
      <p className='text-xl'>{label ?? t('emptyList')}</p>
      {action ?? (
        <Button
          aria-label='Continue Shopping'
          className='h-12 px-10 bg-primary text-white rounded-xl'
          asChild
        >
          <Link href='/' prefetch={true}>
            {t('backToHome')}
          </Link>
        </Button>
      )}
    </div>
  );
};
