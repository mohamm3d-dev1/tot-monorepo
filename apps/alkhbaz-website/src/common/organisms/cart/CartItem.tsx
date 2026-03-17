'use client';

import { useTranslations } from 'next-intl';
import { CartManagerModule } from '@/ecommerce/modules/cart/CartManagerModule';
import {
  changeDateAfterRemoveInStock,
  handlePreBooking,
} from '@/ecommerce/modules/cart/lib/hooks/helpers';
import { GDTO } from '@tot/core';
import { Image, useSonnerToast } from '@tot/ui';
import { useCart } from '@/ecommerce/modules/cart/lib/hooks';
import { Link } from '@/i18n/navigation';

interface CartItemProps {
  item: GDTO.ILineItemTypeDTO;
  initialQuantity?: number;
  locale: string;
  deliveryDate: string;
}

export const CartItem = ({ item, locale, deliveryDate }: CartItemProps) => {
  const t = useTranslations('product');
  const { toast } = useSonnerToast();
  const { updateDeliveryDateCartAction, changeDefaultCart } = useCart();

  const handlePreBookingWrapper = async (cartData: GDTO.ICartDTO) => {
    await handlePreBooking({
      updateDeliveryDateCartAction,
      data: cartData,
      dpDeliveryDateName: deliveryDate,
      t: t,
      toast: toast,
    });
  };

  const handleChangeDateAfterDeleting = async (cartData: GDTO.ICartDTO) => {
    await changeDateAfterRemoveInStock({
      updateDeliveryDateCartAction,
      data: cartData,
      changeDefaultCart,
    });
  };

  return (
    <div className='flex items-center max-sm:gap-y-2 gap-4 border-b border-gray-200 py-4'>
      <Link
        href={`/product/${item?.product?.slug}`}
        className='h-16 w-16 shrink-0 overflow-hidden rounded-md border border-gray-200'
        prefetch={true}
      >
        {item?.imageUrl ? (
          <Image
            src={item?.imageUrl}
            alt={item?.name}
            className='h-full w-full object-cover object-center'
          />
        ) : (
          <div className='flex h-full w-full items-center justify-center bg-gray-100'>
            <span className='text-xs text-gray-500'>No image</span>
          </div>
        )}
      </Link>

      <div className='flex flex-1 flex-col w-full'>
        <Link
          href={`/product/${item?.product?.slug}`}
          className='flex justify-between text-base font-medium text-gray-900 w-full'
          prefetch={true}
        >
          <h3 className='font-bold text-primary'>
            {item?.product?.seoInfo?.pageTitle || item?.name}
          </h3>
          <p className='font-bold text-primary'>{item?.placedPrice?.formattedAmount}</p>
        </Link>

        <div className='mt-2 flex items-center justify-between'>
          <CartManagerModule
            key={item?.id}
            template={{
              option: 'mini',
              variant: {
                option: 'changeQuantityButton',
                props: {
                  'aria-label': 'update quantity cart',
                  params: {
                    type: 'withLineItems',
                  },
                  callbacks: {
                    onSuccess(data) {
                      handlePreBookingWrapper(data as GDTO.ICartDTO);
                    },
                  },
                  item: item,
                  count: {
                    initialValue: item?.quantity,
                    className: 'text-lg',
                  },
                  icons: {
                    decrement: {
                      className: 'w-5 h-5',
                    },
                    increment: {
                      className: 'w-5 h-5',
                    },
                  },
                  buttons: {
                    decrement: {
                      'aria-label': 'decrement',
                      className: 'w-8 h-8 bg-primary/5 border-primary/50 rounded-lg',
                    },
                    increment: {
                      'aria-label': 'increment',
                      className: 'w-8 h-8 bg-primary/5 border-primary/50 rounded-lg',
                    },
                  },
                },
              },
            }}
            locale={locale}
          />

          <CartManagerModule
            template={{
              option: 'mini',
              variant: {
                option: 'removeItemButton',

                props: {
                  children: (
                    <Image
                      src='/images/side-nav/cart-remove-item.svg'
                      alt='trash'
                      width={36}
                      height={36}
                    />
                  ),
                  callbacks: {
                    onSuccess(data) {
                      handleChangeDateAfterDeleting(data as GDTO.ICartDTO);
                    },
                  },
                  buttonProps: {
                    'aria-label': 'remove item from cart button',
                  },
                  itemId: item?.id,
                },
              },
            }}
            locale={locale}
          />
        </div>
      </div>
    </div>
  );
};
