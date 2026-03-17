'use client';
import { GDTO } from '@tot/core';
import { Image, useAppStore, useSonnerToast } from '@tot/ui';

import { WishlistManager } from '@/ecommerce/modules/wishlist';
import { CartManagerModule } from '@/ecommerce/modules/cart/CartManagerModule';
import {
  changeDateAfterRemoveInStock,
  handlePreBooking,
} from '@/ecommerce/modules/cart/lib/hooks/helpers';
import { useCart } from '@/ecommerce/modules/cart/lib/hooks';

export const CartOptionTwo = ({
  item,
  locale,
  t,
  deliveryDate,
  isAuthenticated,
  onNonUser,
}: {
  item: GDTO.ILineItemTypeDTO;
  locale: string;
  t: any;
  deliveryDate: string;
  onNonUser: () => void;
  isAuthenticated: boolean;
}) => {
  const { toast } = useSonnerToast();
  const { updateDeliveryDateCartAction, changeDefaultCart } = useCart();
  const { storeWishlistId } = useAppStore((state) => ({
    storeWishlistId: state.wishlist.default,
  }));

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
    <div className='p-3  not-last:border-b border-black/20'>
      <div className='flex justify-between'>
        <div className='flex gap-2'>
          <Image
            src={item.imageUrl ?? '/images/no-image.webp'}
            fallbackSrc='/images/no-image.webp'
            alt={item.name}
            imgClassName='size-20 h-full rounded-[4px] object-cover'
          />

          <div className='flex flex-col gap-2'>
            <p>{item.name}</p>
            <div className='flex gap-2 items-center'>
              <p className='font-bold text-black leading-[130%] md:text-sm lg:text-lg'>
                {(item?.placedPrice?.amount ?? 0) * (item?.quantity ?? 0)}
                <span className='ps-1'>{t('egp')}</span>
              </p>

              <p className='md:text-sm lg:text-lg leading-[130%] text-black text-center basis-1/3'>
                {item?.placedPrice?.amount}
                <span className='ps-1'>{t('egp')}</span>
              </p>
            </div>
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
                        className: 'w-3 h-3',
                      },
                      increment: {
                        className: 'w-3 h-3',
                      },
                    },
                    buttons: {
                      decrement: {
                        'aria-label': 'decrement',
                        className: 'w-6 h-6 bg-light border-primary/50 rounded-lg',
                      },
                      increment: {
                        'aria-label': 'increment',
                        className: 'w-6 h-6 bg-light border-primary/50 rounded-lg',
                      },
                    },
                  },
                },
              }}
              locale={locale}
            />
          </div>
        </div>

        <div className='flex flex-col  gap-[18px]'>
          <WishlistManager
            template={{
              option: 'mini',
              variant: {
                option: 'wishlistIcon',
                props: {
                  params: {
                    listId: storeWishlistId ?? '',
                    productId: item?.product?.id ?? '',
                  },
                  product: item.product!,
                  icon: {
                    icon: {
                      src: '/images/home/best-discounts/icons/heart.svg',
                      alt: 'add to wishlist',
                    },
                    activeIcon: {
                      src: '/images/home/best-discounts/icons/active-heart.svg',
                      alt: 'remove from wishlist',
                    },
                  },
                  onNonUser,
                  isAuthenticated,
                  wrapperClassName: 'shadow-sm h-8!',
                  size: 'lg',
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
