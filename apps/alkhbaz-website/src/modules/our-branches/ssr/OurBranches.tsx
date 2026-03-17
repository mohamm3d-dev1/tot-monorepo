import { SSRHandler } from '@/ecommerce/modules/fullfillment';
import { OurBranches as CSROurBranches } from '../csr';
import { notFound } from 'next/navigation';

export const OurBranches = async () => {
  const { getFulfillmentCenters } = SSRHandler;

  const { data, serverError, validationErrors } = await getFulfillmentCenters();

  if (serverError || validationErrors || data?.error) return notFound();
  else return <CSROurBranches data={data?.data.items ?? []} />;
};
