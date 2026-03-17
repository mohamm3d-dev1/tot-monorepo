'use client';

import { useCallback, useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';
import { useSonnerToast } from '@tot/ui';
import { GDTO } from '@tot/core';
import { CartManagerModule } from '@/ecommerce/modules/cart/CartManagerModule';
import { useCart } from '@/ecommerce/modules/cart/lib/hooks';
import { handlePreBooking } from '@/ecommerce/modules/cart/lib/hooks/helpers';
import { useRouter } from '@/i18n/navigation';
import { GetComponentProps } from '@/helpers';
import { BuyProduct } from '@/ecommerce/modules/cart/templates/blocks/BuyProduct';
import { AddItemToCartBtn, ChangeQuantityProduct } from '@/ecommerce/modules/cart/templates/blocks';

type TProps = {
  product?: GDTO.IProductDTO;
  deliveryDate: string;
  setSuccess: (success: boolean) => void;
  blocks?: {
    buyProductProps?: GetComponentProps<typeof BuyProduct>;
    changeQtyProps?: GetComponentProps<typeof ChangeQuantityProduct>;
    addItemBtnProps?: GetComponentProps<typeof AddItemToCartBtn>;
  };
};
export const ProductDetailsCartAction = ({ product, deliveryDate, setSuccess, blocks }: TProps) => {
  const [count, setCount] = useState<number>();
  const locale = useLocale();
  const { updateDeliveryDateCartAction } = useCart();
  const t = useTranslations('product');
  const { toast } = useSonnerToast();
  const router = useRouter();

  const handleChangeCount = useCallback((countNumber: number) => {
    setCount(countNumber);
  }, []);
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
    <div className='flex flex-col md:flex-row gap-4'>
      <CartManagerModule
        template={{
          option: 'mini',
          variant: {
            option: 'changeQuantityProduct',
            props: {
              ...blocks?.changeQtyProps,
              'aria-label': 'update quantity product',
              handleChangeCount,
              count: {
                initialValue: 1,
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
      <div className='flex gap-4 w-full'>
        <CartManagerModule
          template={{
            option: 'mini',
            variant: {
              option: 'addItemButton',
              props: {
                ...blocks?.addItemBtnProps,
                className: '!w-full',
                'aria-label': 'add to cart ',
                params: {
                  productId: product?.id ?? '',
                  quantity: 1,
                },
                callbacks: {
                  onSuccess(data) {
                    handlePreBookingWrapper(data as GDTO.ICartDTO);
                  },
                },
                countNumber: count,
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
                ...blocks?.buyProductProps,
                className: 'w-full',
                'aria-label': 'add to cart ',
                params: {
                  productId: product?.id ?? '',
                  quantity: 1,
                },
                counterNumber: count,
                callbacks: {
                  async onSuccess(data) {
                    await handlePreBookingWrapper(data as GDTO.ICartDTO);
                    router.push('/checkout');
                  },
                },
              },
            },
          }}
          locale={locale}
        />
      </div>
    </div>
  );
};
