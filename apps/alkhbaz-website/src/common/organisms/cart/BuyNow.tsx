'use client';
import { useTranslations } from 'next-intl';

import { ButtonWithIcon } from '@/common/molecules';

type TBuyNow = { className: string; handleBuyNow: () => Promise<void> };
export const BuyNow = ({ className, handleBuyNow }: TBuyNow) => {
  const t = useTranslations('cart');

  return (
    <ButtonWithIcon
      button={{
        onClick: handleBuyNow,
        'aria-label': t('buyNow'),
        text: t('buyNow'),
        className: `bg-white rounded-sm hover:bg-[#d3d0dc] transition-all h-7 lg:h-10 font-bold px-2 gap-1  text-[10px] lg:text-base border border-[#2114521A] shadow-none lg:rounded-lg text-primary ${className}`,
      }}
      icon={{
        src: '/images/home/best-discounts/icons/buyNow.svg',
        className: 'hidden lg:flex',
      }}
    />
  );
};
