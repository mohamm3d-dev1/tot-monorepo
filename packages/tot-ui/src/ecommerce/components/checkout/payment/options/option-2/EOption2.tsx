'use client';
import { Banknote, CreditCard } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Option2 } from './Option2';

import { RadioGroup, Separator } from '../../../../../../common';
import { CheckoutCard, CheckoutTitle } from '../../../common';
import { IPaymentOptionItemProps } from '../../types';
import { addPaymentToCart } from '../../paymentHandler';
import { useLoader, useTranslate } from '../../../../../../hooks';
import { cn } from '../../../../../../utils';
import { paymentHelpers } from '../../helpers';

export const EOption2 = ({ cart, className, title, onFinish, paymentMethods, subTitle }: IPaymentOptionItemProps) => {
  let selectedPayment = cart.payments?.at(0)?.paymentGatewayCode;
  const locale = useLocale();
  const { showLoader, hideLoader } = useLoader();
  if (
    paymentHelpers.getPaymentIsPartiallyPaid(
      cart.payments?.at(0)?.amount?.amount as number,
      cart.total?.amount as number,
    )
  ) {
    selectedPayment = cart.availablePaymentMethods?.find(method => method.code?.includes('partial_'))?.code;
  }

  const t = useTranslate('checkout');
  const handlePaymentChange = async (value: string) => {
    showLoader();
    if (cart?.shipments?.length === 0) return onFinish({ error: t('shipmentNotExists') });
    const { data, error } = await addPaymentToCart({ cartData: cart, paymentGatewayCode: value });
    if (data) onFinish({ data });
    else onFinish({ error: t('genericError'), trace: error });
    hideLoader();
  };

  return (
    <CheckoutCard className={cn(className)}>
      {title && (
        <>
          <CheckoutTitle>{title}</CheckoutTitle>
        </>
      )}

      {subTitle && <p className="text-sm text-light-500 mb-4">{subTitle}</p>}
      <RadioGroup
        className="flex flex-col gap-4"
        name="payment"
        value={selectedPayment}
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
        onValueChange={handlePaymentChange}
      >
        {(paymentMethods || cart.availablePaymentMethods)?.map(method => (
          <Option2
            key={method.code}
            method={method}
            description={method?.description}
            icon={paymentMethods ? method.icon : method.name === 'QnbMethod' ? CreditCard : Banknote}
            isSelected={method.code === selectedPayment}
            label={t(method.code)}
            className="w-full"
          />
        ))}
      </RadioGroup>
    </CheckoutCard>
  );
};
