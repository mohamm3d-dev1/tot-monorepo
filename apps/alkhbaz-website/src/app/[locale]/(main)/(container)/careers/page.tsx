import { Careers } from '@/modules';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Careers',
  description: 'Careers',
};
const CareerPage = () => {
  return <Careers.SSR.List />;
};

export default CareerPage;
