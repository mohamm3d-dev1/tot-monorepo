import { Actions } from '@tot/core';
import { notFound } from 'next/navigation';
import { Invoice as CSRInvoice } from '../csr';

export const Invoice = async ({ orderNumber }: { orderNumber: string }) => {
  const { data, validationErrors, serverError } =
    (await Actions.graph.order.getInvoice({ number: orderNumber })) ?? {};
  if (serverError || validationErrors || !data?.data) return notFound();
  return <CSRInvoice data={data.data} />;
};
