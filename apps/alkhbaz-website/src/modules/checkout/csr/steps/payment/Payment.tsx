'use client';

import { useLocale, useTranslations } from 'next-intl';
import moment from 'moment';

import { GDTO } from '@tot/core';
import { CheckoutCard, CheckoutTitle } from '@/common';
import { useCart } from '@/ecommerce/modules/cart/lib/hooks';
import { useSonnerToast, RadioGroup, useLoader, Utils } from '@tot/ui';

import { PaymentItem } from './PaymentItem';
import { useRouter } from '@/i18n/navigation';

export const Payment = ({
  cart,
  deliveryDate,
}: {
  cart: GDTO.ICartDTO | undefined;
  deliveryDate: string;
}) => {
  const { createOrUpdatePaymentAction, isLoading } = useCart();
  const t = useTranslations('checkout');
  const { toast } = useSonnerToast();
  const { showLoader, hideLoader } = useLoader();
  const locale = useLocale();
  const today = moment();
  const router = useRouter();
  const selectedPayment = cart?.payments?.at(0)?.paymentGatewayCode;

  const cartDeliveryDate = moment(
    moment(
      cart?.dynamicProperties?.find((item) => item.name === deliveryDate)?.value ?? new Date(),
    ).format('ddd MMM DD YYYY HH:mm:ss [GMT]ZZ (z)'),
  );
  const isCartHasPrebookingItems =
    (cart?.isValidInventoryQuantity?.error?.length ?? 0) > 0 ||
    cartDeliveryDate.isAfter(today, 'day');

  const preBookingAvailablePaymentMethods = (originCart: GDTO.ICartDTO): GDTO.ICartDTO => {
    let paymentMethods = originCart?.availablePaymentMethods;
    if (isCartHasPrebookingItems || originCart?.fulfillmentCenterId === '130901000000') {
      paymentMethods = originCart?.availablePaymentMethods?.filter(
        (payment) => payment.paymentMethodGroupType === 'BankCard',
      );
    }
    return { ...originCart, availablePaymentMethods: paymentMethods };
  };

  const handlePaymentChange = async (value: string) => {
    if (!cart?.id || !cart?.shipments) {
      toast({ title: t('paymentAddedFailed'), variant: 'error' });
      return;
    }
    showLoader();
    const payment = {
      id: cart?.payments?.at(0)?.id,
      paymentGatewayCode: value ?? '',
      amount: cart?.total!.amount,
      fulfillmentCenterId: cart?.fulfillmentCenterId,
      billingAddress: {
        ...Utils.cleanEmpty(cart?.shipments?.at(0)?.deliveryAddress),
        id: cart?.payments?.at(0)?.billingAddress?.id,
      } as GDTO.IMemberAddressDTO,
    };

    await createOrUpdatePaymentAction(
      {
        cartId: cart?.id,
        type: 'withPayments',
        payment,
      },
      {
        onSuccess: () => {
          toast({ title: t('paymentAdded'), variant: 'success' });
          router.push('/checkout/preview');
        },
        onServerError: () => {
          toast({ title: t('paymentAddedFailed'), variant: 'error' });
        },
        onValidationError: () => {
          toast({ title: t('paymentAddedFailed'), variant: 'error' });
        },
      },
    );

    hideLoader();
  };

  return (
    <CheckoutCard className='bg-light rounded-sm'>
      <CheckoutTitle className='font-bold text-primary border-b border-primary/20 pb-3 mb-3'>
        {t('paymentMethods')}
      </CheckoutTitle>

      <RadioGroup
        className='flex flex-wrap gap-4'
        name='payment'
        value={selectedPayment}
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
        onValueChange={handlePaymentChange}
        disabled={isLoading}
      >
        {preBookingAvailablePaymentMethods(cart!)?.availablePaymentMethods?.map((method) => (
          <PaymentItem
            key={method.code}
            method={method}
            icon={method.logoUrl}
            isSelected={method.code === selectedPayment}
            label={t(method.code as string)}
            className='w-full md:w-[calc(50%-0.5rem)]'
            isLoading={isLoading}
          />
        ))}
      </RadioGroup>
    </CheckoutCard>
  );
};
