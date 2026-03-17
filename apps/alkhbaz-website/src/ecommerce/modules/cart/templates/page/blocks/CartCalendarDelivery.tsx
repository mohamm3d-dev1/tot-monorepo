'use client';

import moment from 'moment';
import { GDTO } from '@tot/core';
import { Image, useAppStore } from '@tot/ui';
import { CartManagerModule } from '@/ecommerce/modules/cart/CartManagerModule';
import { ChangeDateSkeleton } from '@/common';
import { GetComponentProps } from '@/helpers';
import { CalendarDeliveryDate } from '../../mini';

type TCartCalendaryDeliveryProps = {
  locale: string;
  t: any;
  cart: GDTO.ICartDTO;
  deliveryDate: string;
  blocks?: {
    cartManagerProps?: GetComponentProps<typeof CalendarDeliveryDate>;
  };
};
export const CartCalendarDelivery = ({
  locale,
  t,
  cart,
  deliveryDate,
  blocks,
}: TCartCalendaryDeliveryProps) => {
  const { changeDefaultCart } = useAppStore((state) => ({
    changeDefaultCart: state.cart.changeDefaultCart,
  }));
  const isCartHasPrebookingItems = (cart?.isValidInventoryQuantity?.error?.length ?? 0) > 0;
  const deliveryDateValue = cart?.dynamicProperties?.find(
    (item) => item.name === deliveryDate,
  )?.value;

  if (!cart) {
    return <ChangeDateSkeleton />;
  }

  return (
    <CartManagerModule
      key={`${deliveryDateValue}-${isCartHasPrebookingItems}`}
      locale={locale}
      template={{
        option: 'mini',
        variant: {
          option: 'calendarDelivery',
          props: {
            ...blocks?.cartManagerProps,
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

            cartId: cart?.id ?? '',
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
                  'p-0 shadow-none text-black border-[0.5px] p-2 bg-white rounded-lg border-primary/10',
                content: (
                  <div className='flex items-center gap-2'>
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
  );
};
