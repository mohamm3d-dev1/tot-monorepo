'use client';
import { ButtonWithIcon } from '@/common/molecules';
import { useTranslations } from 'next-intl';

export type TAddToCart = { className: string; handleAddToCart: () => Promise<void> };
export const AddToCart = ({ className, handleAddToCart }: TAddToCart) => {
  const t = useTranslations('cart');

  return (
    <ButtonWithIcon
      button={{
        'aria-label': t('addToCart'),
        text: t('addToCart'),
        onClick: handleAddToCart,
        className: `bg-primary rounded-sm hover:bg-[#4d4375] h-7 lg:h-10 transition-all px-2 gap-1 font-bold text-[10px] lg:text-base lg:rounded-lg text-white ${className}`,
      }}
      icon={{
        src: '/images/home/best-discounts/icons/addToCart.svg',
        className: 'hidden lg:flex',
      }}
    />
  );
};
