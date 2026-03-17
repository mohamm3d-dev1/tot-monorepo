'use client';
import { useTranslations } from 'next-intl';

import { GDTO } from '@tot/core';

import { CheckoutValidator } from './CheckoutValidator';
import { SidebarStepNavigator } from './SidebarStepNavigator';
import { useRouter } from '@/i18n/navigation';
import { useSession } from 'next-auth/react';

export const SidebarNavigator = ({
  cart,
  page,
  deliveryDate,
}: {
  cart: GDTO.ICartDTO;
  page: string;
  deliveryDate: string;
}) => {
  const t = useTranslations('checkout');
  const router = useRouter();
  const { data: session } = useSession();

  const getNextLabel = () => {
    if (page == 'address' || !page) {
      return t('proceedToPayment');
    } else if (page == 'payment') {
      return t('proceedToPreview');
    } else return t('proceedToCheckout');
  };

  const isAllowNextStep = (step: number) => {
    if (step === 1 && session?.isAuthorized) {
      return cart?.shipments?.at(0)?.deliveryAddress != null;
    }
    if (step === 1 || !page) {
      return (cart?.items?.length || 0) > 0;
    }
    if (step === 2) {
      return !!cart?.payments?.at(0)?.paymentGatewayCode;
    }
    return true;
  };

  const getPageIndex = () => {
    switch (page) {
      case 'address':
        return 1;
      case 'payment':
        return 2;
      case 'preview':
        return 3;
    }
  };

  const getNextPage = () => {
    switch (page) {
      case 'address':
        return 'payment';
      case 'payment':
        return 'preview';
      default:
        return 'payment';
    }
  };

  return (
    <SidebarStepNavigator
      currentStep={getPageIndex() || 1}
      nextLabel={getNextLabel()}
      stepsCount={3}
      onClickNext={() => {
        router.push(`/checkout/${getNextPage()}`);
      }}
      isALlowNextStep={isAllowNextStep}
      nextClassName='bg-primary font-semibold text-[20px] text-white h-full rounded-lg no-underline w-full'
      ActionButton={
        <CheckoutValidator
          cart={cart}
          btnClassName='bg-primary font-semibold text-[20px] text-white h-full rounded-lg no-underline w-full'
          deliveryDate={deliveryDate}
        />
      }
    />
  );
};
