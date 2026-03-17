import { BookDesign } from '@/modules';
import { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Book Design',
  description: 'Book Design',
};

const Page = () => {
  return <BookDesign.SSR.BookDesign />;
};

export default Page;
