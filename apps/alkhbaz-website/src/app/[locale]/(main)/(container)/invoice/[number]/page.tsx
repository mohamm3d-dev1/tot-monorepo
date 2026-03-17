import { Invoice } from '@/modules';
import { notFound } from 'next/navigation';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Invoice',
  description: 'Invoice',
};

const Page = async ({ params }: { params: Promise<{ number?: string }> }) => {
  const orderNumber = (await params).number;

  if (!orderNumber) return notFound();

  return <Invoice.SSR.Invoice orderNumber={orderNumber} />;
};

export default Page;
