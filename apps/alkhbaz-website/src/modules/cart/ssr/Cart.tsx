import { env } from '@tot/core';
import { CartWrapper } from '../csr/CartWrapper';

export const Cart = async ({ locale }: { locale: string }) => {
  return <CartWrapper deliveryDate={env.DP_DELIVERY_DATE_NAME} locale={locale} />;
};
