'use client';
import { useState } from 'react';
import { Loader2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@navigation';

import { Actions } from '@tot/core';
import { Button, FormikValues, Image, useAppStore } from '@tot/ui';

import { PromoCodeForm } from './PromoCodeForm';
import { GetComponentProps } from '@/helpers';

type IPromoCodeProps = {
  blocks?: {
    promoCodeFormProps?: GetComponentProps<typeof PromoCodeForm>;
  };
};
export const PromoCode = ({ blocks }: IPromoCodeProps) => {
  const t = useTranslations('cart');
  const [state, setState] = useState({
    isLoading: false,
    couponAttempted: false,
  });

  const router = useRouter();

  const { changeDefaultCart, cart } = useAppStore((state) => ({
    changeDefaultCart: state.cart.changeDefaultCart,
    cart: state.cart.default,
  }));

  const isCouponApplied = cart?.coupons?.some((coupon) => coupon?.isAppliedSuccessfully);
  const isCouponsNotEmpty = cart?.coupons?.length !== 0;

  const showCouponStatus = state?.couponAttempted && isCouponsNotEmpty;

  const FieldComponent = ({ children, resetForm }: { children: any; resetForm: any }) => {
    return showCouponStatus ? (
      <div className='flex justify-between items-center bg-white gap-2 border border-black/10 rounded-sm h-12 px-4 py-6 mb-2 col-span-6'>
        {isCouponApplied ? (
          <p className='flex gap-2'>
            {t('appliedCoupon')}
            <span className='text-success'>{cart?.coupons?.at(0)?.code}</span>
          </p>
        ) : (
          <p className='flex gap-2'>
            {t('invalidCoupon')}
            <span className='text-danger'>{cart?.coupons?.at(0)?.code}</span>
          </p>
        )}

        <Button
          aria-label={t('remove')}
          variant='link'
          type='button'
          className='p-0'
          disabled={state?.isLoading}
          onClick={() => {
            handleRemoveCoupon(cart?.coupons?.at(0)?.code ?? '');
            resetForm();
          }}
        >
          {state?.isLoading ? <Loader2 className='size-4 animate-spin' /> : t('remove')}
        </Button>
      </div>
    ) : (
      <div className='relative [&>div]:mb-0 [&_span]:hidden col-span-6'>
        {children}

        <Image
          src={'/images/cart/promo.webp'}
          alt='promo icon'
          imgClassName='size-6'
          className='absolute start-3 w-6 h-6 -top-[45%]'
        />

        <Button
          aria-label={t('apply')}
          type='submit'
          className='absolute end-3 top-[40%] -translate-y-1/2 bg-black/20 rounded-sm leading-[130%] font-bold text-sm'
        >
          {state?.isLoading ? <Loader2 className='size-4 animate-spin' /> : t('apply')}
        </Button>
      </div>
    );
  };

  const onSubmit = async (values: FormikValues) => {
    if (!values.promoCode) return;
    setState((prev) => ({ ...prev, couponAttempted: true }));
    handleAddCoupon(values);
  };

  const handleAddCoupon = async (values: FormikValues) => {
    if (!values.promoCode) return;

    setState((prev) => ({ ...prev, isLoading: true }));
    const { data: coupon } =
      (await Actions.graph.coupon.addCoupon({
        cartId: cart?.id,
        couponCode: values.promoCode,
        type: 'full',
      })) ?? {};
    if (coupon?.data) {
      changeDefaultCart(coupon.data);
      router.refresh();
    }
    setState((prev) => ({ ...prev, isLoading: false }));
  };

  const handleRemoveCoupon = async (couponCode: string) => {
    setState((prev) => ({ ...prev, isLoading: true }));
    setState((prev) => ({ ...prev, couponAttempted: false }));
    const { data: coupon } =
      (await Actions.graph.coupon.removeCoupon({
        cartId: cart?.id,
        couponCode,
        type: 'full',
      })) ?? {};

    if (coupon?.data) {
      changeDefaultCart(coupon.data);
      router.refresh();
    }
    setState((prev) => ({ ...prev, isLoading: false }));
  };

  return (
    <PromoCodeForm
      onSubmit={onSubmit}
      t={t}
      form={{ FieldComponent }}
      {...blocks?.promoCodeFormProps}
    />
  );
};
