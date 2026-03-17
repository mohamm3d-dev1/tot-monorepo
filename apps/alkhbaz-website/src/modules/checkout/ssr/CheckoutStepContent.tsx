import { env, GDTO } from '@tot/core';
import { Payment, Preview } from '../csr/steps';
import { Shipments } from './Shipments';
import { Suspense } from 'react';

export const CheckoutStepContent = ({
  cart,
  page,
  locale,
}: {
  cart: GDTO.ICartDTO;
  page: string;
  storeId: string;
  locale: string;
}) => {
  return (
    <div>
      {page === 'address' && (
        <Suspense fallback={<div>Loading...</div>}>
          <Shipments locale={locale} cart={cart} />
        </Suspense>
      )}
      {page === 'payment' && <Payment deliveryDate={env.DP_DELIVERY_DATE_NAME} cart={cart} />}
      {page === 'preview' && <Preview cart={cart} />}
    </div>
  );
};
