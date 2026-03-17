import { Branches } from '@/modules';
import { Metadata } from 'next';
import { Suspense } from 'react';

export const metadata: Metadata = {
  title: 'Our Branches',
};
const Page = () => {
  return (
    <Suspense fallback={<>Loading ...</>}>
      <Branches.SSR.OurBranches />
    </Suspense>
  );
};

export default Page;
