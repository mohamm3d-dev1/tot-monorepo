'use client';
import { GDTO } from '@tot/core';
import { Button, useLoader } from '@tot/ui';
import { useTranslations } from 'next-intl';

import { Link } from '@navigation';

export const CartFooter = ({
  cart,
  suggestProducts,
  setOpen,
}: {
  cart: GDTO.ICartDTO;
  suggestProducts: React.ReactNode;
  setOpen: (open: boolean) => void;
}) => {
  const t = useTranslations('cart');
  const { showLoader } = useLoader();

  return (
    <div className='w-full flex flex-col gap-4'>
      {suggestProducts}
      <div className='px-4 flex justify-between items-center py-2 md:py-4 bg-primary/7 border-[0.5px] border-primary/7 rounded-lg'>
        <p className='text-lg font-bold text-black'>{t('total')}</p>
        <p className='text-lg font-bold text-primary'>{cart?.total?.formattedAmount}</p>
      </div>
      <div className='flex border-t-[0.5px] border-[#8d5d5d33] pt-4 gap-4'>
        <Button
          className={`bg-primary w-[50%] h-10 hover:bg-[#4d4375] px-6 transition-all font-bold text-xs lg:text-base rounded-lg text-white`}
          aria-label={t('goToCheckout')}
          asChild
          onClick={() => showLoader()}
        >
          <Link href='/checkout'>{t('goToCheckout')}</Link>
        </Button>
        <Button
          className={`bg-white w-[50%] h-10 hover:bg-[#d3d0dc] px-6 transition-all font-bold text-xs lg:text-base border border-[#2114521A] shadow-none rounded-lg text-primary`}
          aria-label={t('viewCart')}
          asChild
          onClick={() => setOpen(false)}
        >
          <Link href='/cart' prefetch={true}>
            {t('viewCart')}
          </Link>
        </Button>
      </div>
    </div>
  );
};
