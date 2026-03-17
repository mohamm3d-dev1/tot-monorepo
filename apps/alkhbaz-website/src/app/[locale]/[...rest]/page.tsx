import { Metadata } from 'next';
import { Custom404 } from '@/modules';

export const metadata: Metadata = {
  title: 'Not Found',
};
const Page = () => {
  return <Custom404 />;
};

export default Page;
