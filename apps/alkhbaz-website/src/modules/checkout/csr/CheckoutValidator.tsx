'use client';
import { useState } from 'react';
import { useLocale, useTranslations } from 'next-intl';

import { Modal } from '@/common';
import { GDTO } from '@tot/core';
import { Button, cn, useLoader } from '@tot/ui';

import { useCheckoutValidator } from './helpers/useCheckoutValidator';
import { useAlkhbazValidations } from './helpers/useAlkhbazValidations';
import { useCart } from '@/ecommerce/modules/cart/lib/hooks';
import { usePayment } from '@/ecommerce/modules/payment/lib/hooks/usePayment';
import { useSession } from 'next-auth/react';
import { useOrder } from '@/ecommerce/modules/order/lib/hooks';

export const CheckoutValidator = ({
  cart,
  btnClassName,
  deliveryDate,
}: {
  cart: GDTO.ICartDTO;
  btnClassName?: string;
  deliveryDate?: string;
}) => {
  const [open, setOpen] = useState(false);
  const { data: session } = useSession();
  const { showLoader, hideLoader } = useLoader();
  const t = useTranslations('checkout');
  const { createOrderCartAction } = useCart();
  const { updateOrderSource } = useOrder();
  const { isPaymentHasMethodGatewayAction, loadPaymentConfiguration, payAction } = usePayment();
  const paymentGateway = payAction();
  const locale = useLocale();
  const { additionalValidators } = useAlkhbazValidations(cart, t, deliveryDate);

  const { validate } = useCheckoutValidator(cart, t, additionalValidators);
  const checkoutProcess = async () => {
    showLoader();
    if (!session?.user?.id) {
      return;
    }
    await createOrderCartAction(cart?.id ?? '', {
      async onSuccess(orderData) {
        await updateOrderSource(
          { orderId: orderData?.id },
          {
            onSuccess() {},
          },
        );
        let activePaymentMethodCode = orderData.inPayments.at(0)!.gatewayCode!;

        /* PreBooking */
        if (
          orderData.inPayments.length > 1 &&
          orderData.inPayments.some(
            (payment: any) => payment.paymentMethod?.paymentMethodGroupType === 1,
          )
        ) {
          activePaymentMethodCode = orderData.inPayments.find(
            (payment: any) => payment.paymentMethod?.paymentMethodGroupType === 1,
          )!.gatewayCode!;
        }
        await isPaymentHasMethodGatewayAction(
          {
            methodName: activePaymentMethodCode,
          },
          {
            async onSuccess(data) {
              if (data) {
                await loadPaymentConfiguration(
                  {
                    methodName: activePaymentMethodCode as any,
                    params: {
                      orderId: orderData?.id,
                      redirectUrl: `/payment-callback/${orderData?.id}`,
                    },
                  },
                  {
                    onSuccess(data) {
                      if (data) paymentGateway.pay(activePaymentMethodCode, data);
                      else window.location.href = `/order-confirmed/${orderData?.id}`;
                    },
                  },
                );
              } else {
                window.location.href = `/order-confirmed/${orderData?.id}`;
              }
            },
            onServerError() {
              hideLoader();
            },
            onValidationError() {
              hideLoader();
            },
          },
        );
      },
    });
    // await checkout(
    //   { userId: session?.user?.id },
    //   {
    //     async onSuccess(data) {
    //       if (!cart?.id) {
    //         return;
    //       }

    //     },
    //     onServerError(error) {
    //       console.log(error);
    //       hideLoader();
    //     },
    //     onValidationError(error) {
    //       console.log(error);
    //       hideLoader();
    //     },
    //   },
    // );
  };
  return (
    <Modal
      open={open}
      onOpenChange={() => setOpen(false)}
      header={{
        content: t('purchaseConfirm'),
        wrapperClassName: 'w-full',
        className: 'text-lg font-bold text-center',
      }}
      content={{
        content: (
          <div className='flex flex-col gap-8 items-center justify-center h-full'>
            <h4 className='text-lg font-semibold text-center'>{t('checkoutValidatorTitle')}</h4>
            <div className='w-full flex items-center text-center gap-4'>
              <Button
                aria-label='processed'
                variant='ghost'
                className='w-full h-auto py-2 text-md rounded-lg bg-primary px-4 text-white'
                onClick={() => checkoutProcess()}
              >
                {t('processed')}
              </Button>
              <Button
                aria-label='cancel'
                variant='ghost'
                className='w-full h-auto py-2 text-md border border-primary text-primary rounded-lg hover:bg-white hover:text-primary'
                onClick={() => setOpen(false)}
              >
                {t('cancel')}
              </Button>
            </div>
          </div>
        ),
        wrapperClassName: 'border-none flex flex-col items-center text-[18px]',
        className: 'flex-1 overflow-y-auto min-h-fit!',
      }}
      wrapperClassName={`${locale === 'ar' ? 'rtl' : 'ltr'}`}
      trigger={{
        content: (
          <Button
            aria-label='clear'
            variant='outline'
            radius='full'
            className={cn('h-10 border-none hover:bg-primary w-full', btnClassName)}
            onClick={async () => {
              showLoader();
              const isValid = await validate();
              hideLoader();
              if (isValid) {
                setOpen(true);
              }
            }}
          >
            {t('placeOrder')}
          </Button>
        ),
        className: 'w-full',
      }}
    />
  );
};
