import { SSRHandlers } from '@/ecommerce/modules/order/lib';
import { OrdersWrapper } from '../csr';

export const SsrOrders = async ({ locale }: { locale: 'ar' | 'en' }) => {
  const result = await SSRHandlers.getCustomerOrders();
  return <OrdersWrapper data={result?.data?.data} locale={locale} />;
};
