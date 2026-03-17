import { Checkout } from '@/modules';
import { Actions } from '@tot/core';
import { Metadata } from 'next';
import { redirect } from 'next/navigation';

export const metadata: Metadata = {
  title: 'Order Confirmed',
};

const Page = async ({ params }: { params: Promise<{ locale: string; orderNumber: string }> }) => {
  const { orderNumber } = await params;
  const { data, serverError, validationErrors } = await Actions.graph.order.getInvoice({
    id: orderNumber,
  });
  if (!data?.data) redirect('/500');

  return <Checkout.CSR.StatusCard order={data.data} />;
};

export default Page;
