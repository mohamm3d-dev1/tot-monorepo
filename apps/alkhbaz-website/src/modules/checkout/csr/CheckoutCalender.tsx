'use client';
import moment from 'moment';
import { useLocale, useTranslations } from 'next-intl';

import { CartManagerModule } from '@/ecommerce/modules/cart';
import { useCart } from '@/ecommerce/modules/cart/lib/hooks';
import { GDTO } from '@tot/core';
import { Image } from '@tot/ui';
import { ChangeDateSkeleton } from '@/common';

export const CheckoutCalender = ({
  cart,
  deliveryDate,
}: {
  cart: GDTO.ICartDTO;
  deliveryDate: string;
}) => {
  const { changeDefaultCart } = useCart();
  const t = useTranslations('checkout');
  const locale = useLocale();

  const isCartHasPrebookingItems = (cart?.isValidInventoryQuantity?.error?.length ?? 0) > 0;
  const deliveryDateValue = cart?.dynamicProperties?.find(
    (item) => item.name === deliveryDate,
  )?.value;

  return (
    <>
      {!cart || !cart?.id ? (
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
                      ...cart,
                      dynamicProperties: dp,
                    });
                  },
                },
                isCartHasPrebookingItems,
                deliveryDateValue,
                cartId: cart?.id,
                wrapperClassName:
                  'bg-light border-[0.5px] border-primary/10 p-2 rounded-lg justify-between mb-3',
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
    </>
  );
};
