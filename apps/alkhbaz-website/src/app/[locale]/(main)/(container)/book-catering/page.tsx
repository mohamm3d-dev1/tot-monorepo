import { BookCatering } from '@/modules';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book Catering',
  description: 'Book Catering',
};

const Page = () => {
  return <BookCatering.SSR.BookCatering />;
};

export default Page;
