'use client';

import Lottie from 'lottie-react';
import { useEffect, useRef, useState } from 'react';
import { motion, Transition } from 'motion/react';

import { Image, useAppStore, useSonnerToast } from '@tot/ui';
import { Badge, AnimationWrapper } from '@/common';
import { WishlistManager } from '@/ecommerce/modules/wishlist';

import { ProductCardO1Props } from './types';
import cartSuccess from '../../../../../public/data/cart-lottie.json';
import { CartManagerModule } from '@/ecommerce/modules/cart/CartManagerModule';
import { handlePreBooking } from '@/ecommerce/modules/cart/lib/hooks/helpers';
import { GDTO } from '@tot/core';
import { useTranslations } from 'next-intl';
import { useCart } from '@/ecommerce/modules/cart/lib/hooks';

export const ProductCardO1 = ({
  product,
  wrapperClassName,
  noImgSrc,
  badges,
  wishList,
  locale,
  link,
  deliveryDate,
  onRedirect,
}: ProductCardO1Props) => {
  const t = useTranslations('product');
  const { toast } = useSonnerToast();
  const transition: Transition = {
    duration: 0.5,
    ease: 'easeInOut',
  };

  const Link = link.linkTag;

  const [success, setSuccess] = useState(false);

  const { storeWishlistId } = useAppStore((state) => ({
    storeWishlistId: state.wishlist.default,
  }));
  const { updateDeliveryDateCartAction } = useCart();
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!success) return;

    timerRef.current = setTimeout(() => {
      setSuccess(false);
    }, 2000);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [success]);

  const handlePreBookingWrapper = async (cartData: GDTO.ICartDTO) => {
    setSuccess(true);
    await handlePreBooking({
      updateDeliveryDateCartAction,
      data: cartData,
      dpDeliveryDateName: deliveryDate,
      t: t,
      toast: toast,
    });
  };

  return (
    <div
      className={`w-full hover:bg-[#DAD5ED] bg-light group rounded-2xl overflow-hidden transition-all duration-300 h-full flex flex-col ${wrapperClassName}`}
    >
      <div className='relative mx-1 mt-2 lg:mx-2 xl:mx-4 xl:mt-4 rounded-lg overflow-hidden'>
        <Link href={link.href(product)} className={link.className} prefetch={true}>
          <Image
            src={product.imgSrc ?? noImgSrc}
            alt={noImgSrc}
            className='aspect-square overflow-hidden rounded-lg h-full'
            imgClassName='group-hover:scale-105 w-full transition-transform duration-300 h-full object-cover'
            fallbackSrc={noImgSrc}
          />
        </Link>
        {badges && badges?.map((badge, index) => <Badge {...badge} key={index} />)}
        {wishList && (
          <WishlistManager
            template={{
              option: 'mini',
              variant: {
                option: 'wishlistIconOverlay',
                props: {
                  params: {
                    listId: storeWishlistId ?? '',
                    productId: product?.id,
                  },

                  product,
                  ...wishList,
                },
              },
            }}
            locale={locale}
          />
        )}

        <AnimationWrapper>
          {success && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={transition}
              className='absolute bg-[#63CE6699] flex items-center justify-center top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 z-10 w-full h-full'
            >
              <Lottie className='size-[68px]' animationData={cartSuccess} />
            </motion.div>
          )}
        </AnimationWrapper>
      </div>

      <div className='px-2 xl:px-4 pb-5 pt-4 flex flex-col flex-1'>
        <Link href={`/product/${product?.slug}`} prefetch={true}>
          <h3 className='xl:text-[20px] lg:text-[18px] text-center font-bold text-sm lg:h-[60px] h-[42px] text-[#404040]'>
            {product.seoInfo?.pageTitle || product.name}
          </h3>
        </Link>
        <div className='flex items-center justify-center gap-4 my-3 lg:text-lg text-sm font-extrabold'>
          {product.price?.discountAmount && product.price.discountAmount.amount > 0 ? (
            <>
              <span className='text-primary'>{product.price.actual?.formattedAmount}</span>
              <del className='text-base font-medium text-[#4F4F4F]'>
                {product.price.list?.formattedAmount}
              </del>
            </>
          ) : (
            <span className='text-lg font-bold text-center text-primary'>
              {product.price?.list?.formattedAmount}
            </span>
          )}
        </div>
        <div className='flex gap-2 justify-center mt-auto'>
          <CartManagerModule
            template={{
              option: 'mini',
              variant: {
                option: 'addItemButton',
                props: {
                  className: 'w-[55%]! lg:text-[12px]! xl:text-[18px]!',
                  'aria-label': 'add to cart ',
                  params: {
                    productId: product?.id,
                    quantity: 1,
                  },
                  callbacks: {
                    onSuccess(data) {
                      handlePreBookingWrapper(data as GDTO.ICartDTO);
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
                option: 'buyProductNow',
                props: {
                  className: 'w-[45%]! lg:text-[12px]! xl:text-[18px]!',
                  'aria-label': 'add to cart ',
                  params: {
                    productId: product?.id,
                    quantity: 1,
                  },
                  callbacks: {
                    onSuccess(data) {
                      handlePreBookingWrapper(data as GDTO.ICartDTO);
                      if (onRedirect) {
                        onRedirect?.();
                      }
                    },
                  },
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
