'use client';

import { useTranslations } from 'next-intl';
import { Check, ClockFading, Package, Truck, X } from 'lucide-react';

import { GDTO } from '@tot/core';
import { Button, Image } from '@tot/ui';
import { Link } from '@/i18n/navigation';

interface StatusCardProps {
  order: GDTO.IInvoiceDTO;
}

export function StatusCard({ order }: StatusCardProps) {
  const isSuccess = order.status !== 'Rejected' && order.status !== 'Cancelled';
  const t = useTranslations('orderStatus');

  const imageUrl = isSuccess
    ? '/images/checkout/order-success.webp'
    : '/images/checkout/order-fail.webp';

  return (
    <div className='flex flex-col items-center mb-10 gap-5'>
      <div className='mb-6 flex justify-center'>
        <div className='relative size-[274px] md:size-[374px]'>
          <Image
            src={imageUrl || ''}
            alt={isSuccess ? 'Success' : 'Error'}
            fill
            className='object-contain'
            priority
          />
        </div>
      </div>

      <h2 className='text-2xl font-bold text-gray-900'>{t(isSuccess ? 'thankYou' : 'tryAgain')}</h2>
      <p className='font-bold'>{t(isSuccess ? 'orderSuccess' : 'orderFail')}</p>

      <div className='flex gap-1 items-center justify-center w-full'>
        <p className='font-semibold'>{t('orderNumber')}:</p>
        <Link href={`/invoice/${order.number}`} className='text-blue-500 underline' prefetch={true}>
          #{order.number}
        </Link>
      </div>

      <div className='flex gap-1 items-center w-full justify-center flex-col md:flex-row'>
        <p className='text-sm'>{t('contactUs')}</p>
        <a href='tel:01205977776' target='_blank' className='font-semibold text-gray-900'>
          01205977776
        </a>
      </div>

      <div className='flex gap-3 mb-8'>
        <Button
          aria-label={t('trackOrder')}
          asChild
          className='flex-1 bg-primary hover:bg-primary/90 text-white'
        >
          <Link href={`/invoice/${order.number}`} prefetch={true}>
            {t('trackOrder')}
          </Link>
        </Button>
        <Button
          variant='outline'
          aria-label={t('backToHome')}
          className='flex-1 text-primary border-primary/40 bg-transparent w-fit'
          asChild
        >
          <Link href='/'>{t('backToHome')}</Link>
        </Button>
      </div>

      <div className='flex justify-between items-center w-full md:max-w-[50%]'>
        <div className='flex flex-col items-center gap-2'>
          {isSuccess ? (
            <div className='w-8 h-8 rounded-full bg-success flex items-center justify-center'>
              <Check className='w-5 h-5 text-white' />
            </div>
          ) : (
            <div className='w-8 h-8 rounded-full bg-danger flex items-center justify-center'>
              <X className='w-5 h-5 text-white' />
            </div>
          )}
          <p className='text-xs font-semibold text-gray-900'>{t('orderStatus')}</p>
        </div>
        <div className='flex flex-col items-center gap-2'>
          <div className='w-8 h-8 rounded-full flex items-center justify-center text-xs bg-light'>
            <ClockFading className='w-4 h-4 text-gray-500' />
          </div>
          <p className='text-xs text-gray-500'>{t('preparing')}</p>
        </div>
        <div className='flex flex-col items-center gap-2'>
          <div className='w-8 h-8 rounded-full flex items-center justify-center text-xs bg-light'>
            <Truck className='w-4 h-4 text-gray-500' />
          </div>
          <p className='text-xs text-gray-500'>{t('shipping')}</p>
        </div>
        <div className='flex flex-col items-center gap-2'>
          <div className='w-8 h-8 rounded-full flex items-center bg-light justify-center text-xs'>
            <Package className='w-4 h-4 text-gray-500' />
          </div>
          <p className='text-xs text-gray-500'>{t('delivery')}</p>
        </div>
      </div>
    </div>
  );
}
