'use client';
import { useTranslations } from 'next-intl';
import moment from 'moment';
import { X } from 'lucide-react';
import { GDTO } from '@tot/core';
import { Image } from '@tot/ui';
import { CartManagerModule } from '@/ecommerce/modules/cart/CartManagerModule';
import { useCart } from '@/ecommerce/modules/cart/lib/hooks';
import { ChangeDateSkeleton } from '@/common/skeleton';

export const CartHeader = ({
  cart,
  locale,
  deliveryDate,
  setOpen,
}: {
  cart: GDTO.ICartDTO;
  locale: string;
  deliveryDate: string;
  setOpen: (open: boolean) => void;
}) => {
  const t = useTranslations('cart');
  const { cart: cartData, changeDefaultCart } = useCart();
  const isCartHasPrebookingItems = (cartData?.isValidInventoryQuantity?.error?.length ?? 0) > 0;

  const deliveryDateValue = cartData?.dynamicProperties?.find(
    (item) => item.name === deliveryDate,
  )?.value;
  return (
    <div className=' pb-4 border-b-[0.5px] border-gray/25 w-full'>
      <div className='flex justify-between mb-3'>
        <div className='font-bold items-center flex gap-2'>
          <Image width={24} height={24} src={'/images/navbar/icons/cart.svg'} alt={'Cart'} />
          <p className='text-black'> {t('shoppingCart')}:</p>
          <p className='bg-yellow/40 w-fit px-3 text-primary rounded-lg size-8 flex items-center justify-center'>
            {cart?.itemsCount}
          </p>
        </div>
        <X size={20} color='#05001A99' onClick={() => setOpen(false)} className='cursor-pointer' />
      </div>
      {!cartData || !cartData?.id ? (
        <ChangeDateSkeleton />
      ) : (
        <CartManagerModule
          key={`${deliveryDateValue}-${isCartHasPrebookingItems}`}
          locale={locale}
          template={{
            option: 'mini',
            variant: {
              option: 'calendarDelivery',
              props: {
                params: {},
                callbacks: {
                  onSuccess(data) {
                    const dp = data?.dynamicProperties ?? [];
                    changeDefaultCart({
                      ...cartData,
                      dynamicProperties: dp,
                    });
                  },
                },
                isCartHasPrebookingItems,
                deliveryDateValue,
                cartId: cartData?.id,
                wrapperClassName:
                  'bg-light border-[0.5px] border-primary/10 p-2 rounded-lg justify-between',
                text: {
                  text: (selectedDate) =>
                    `${t('deliveryAt')} ${moment(selectedDate).format('D/MM/YYYY')}`,
                  className: 'text-md text-primary font-bold shrink-0',
                },
                icon: {
                  src: '/images/navbar/icons/fast-delivery.svg',
                  size: 'lg',
                },
                popoverCalender: {
                  trigger: {
                    'aria-label': 'calender trigger',
                    className:
                      'p-0 shadow-none text-black border-[0.5px] p-2 bg-white rounded-lg border-primary/10 ',
                    content: (
                      <div className='flex items-center gap-2 w-full text-nowrap'>
                        <Image
                          width={16}
                          height={16}
                          src={'/images/navbar/icons/date.svg'}
                          alt={'Cart'}
                          className='object-cover'
                        />
                        <p className='text-md text-primary font-bold'>{t('changeDate')}</p>
                      </div>
                    ) as any,
                  },
                  calendar: {
                    'aria-label': 'calender',
                    mode: 'single',
                    selectedClassName: 'bg-primary text-white',
                    className: 'border rounded-lg border-primary/20 bg-white',
                  },
                },
              },
            },
          }}
        />
      )}
    </div>
  );
};
