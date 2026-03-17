'use client';

import { Suspense, use, useEffect } from 'react';

import { useRouter } from '@navigation';
import { Actions } from '@tot/core';
import { useLoader } from '@tot/ui';

const Page = ({
  params,
  searchParams,
}: {
  searchParams: Promise<any>;
  params: Promise<{ orderId: string }>;
}) => {
  const router = useRouter();
  const searchParam = use(searchParams);
  const { orderId } = use(params);
  const { showLoader } = useLoader();
  useEffect(() => {
    const checkPaymentStatus = async () => {
      showLoader();
      const {
        data: paymentStatus,
        serverError,
        validationErrors,
      } = (await Actions.graph.payment.confirmPayment({
        methodName: 'QnbMethod',
        params: { orderId: orderId, query: searchParam },
      })) ?? {};
      if (paymentStatus?.data) router.replace(`/order-confirmed/${orderId}`);
      else router.replace(`/order-rejected/${orderId}`);
    };
    checkPaymentStatus();
  });
  return (
    <Suspense fallback={<>Loading ...</>}>
      <></>
    </Suspense>
  );
};

export default Page;
