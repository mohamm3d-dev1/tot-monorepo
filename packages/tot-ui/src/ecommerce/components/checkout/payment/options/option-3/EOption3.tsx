'use client';
import { Banknote, CreditCard } from 'lucide-react';
import { useLocale } from 'next-intl';
import { Option3 } from './Option3';

import { RadioGroup, Separator } from '../../../../../../common';
import { CheckoutCard, CheckoutTitle } from '../../../common';
import { IPaymentOptionItemProps } from '../../types';
import { addPaymentToCart } from '../../paymentHandler';
import { useLoader, useTranslate } from '../../../../../../hooks';
import { cn } from '../../../../../../utils';
import { paymentHelpers } from '../../helpers';

export const EOption3 = ({
  cart,
  className,
  title,
  onFinish,
  titleClassName,
  labelClassName,
  paymentMethods,
}: IPaymentOptionItemProps) => {
  let selectedPayment = cart.payments?.at(0)?.paymentGatewayCode;
  const locale = useLocale();
  const { showLoader, hideLoader } = useLoader();
  if (
    paymentHelpers.getPaymentIsPartiallyPaid(
      cart.payments?.at(0)?.amount?.amount as number,
      cart.total?.amount as number
    )
  ) {
    selectedPayment = paymentMethods?.find((method) =>
      method.code?.includes("partial_")
    )?.code;
  }

  const t = useTranslate("checkout");
  const handlePaymentChange = async (value: string) => {
    showLoader();
    if (cart?.shipments?.length === 0)
      return onFinish({ error: t("shipmentNotExists") });
    const { data, error } = await addPaymentToCart({
      cartData: cart,
      paymentGatewayCode: value,
    });
    if (data) onFinish({ data });
    else onFinish({ error: t("genericError"), trace: error });
    hideLoader();
  };

  return (
    <CheckoutCard className={cn(className)}>
      {title && (
        <>
          <CheckoutTitle className={cn(titleClassName)}>{title}</CheckoutTitle>
          <Separator className="my-4 bg-light-100" />
        </>
      )}

      <RadioGroup
        className="flex flex-wrap gap-4"
        name="payment"
        value={selectedPayment}
        dir={locale === "ar" ? "rtl" : "ltr"}
        onValueChange={handlePaymentChange}
      >
        {paymentMethods?.map((method) => (
          <Option3
            key={method.code}
            method={method}
            icon={method.name === "QnbMethod" ? CreditCard : Banknote}
            isSelected={method.code === selectedPayment}
            label={t(method.code)}
            className={cn("w-full md:w-[calc(50%-0.5rem)]", labelClassName)}
          />
        ))}
      </RadioGroup>
    </CheckoutCard>
  );
};
