import { Metadata } from 'next';

import { ContactUs } from '@/modules';

export const metadata: Metadata = {
  title: 'Contact Us',
  description:
    'Have questions or need support? Reach out to our team through our Contact Us page and we’ll respond as soon as possible.',
};

const Page = () => {
  return <ContactUs.SSR.ContactUs />;
};

export default Page;
