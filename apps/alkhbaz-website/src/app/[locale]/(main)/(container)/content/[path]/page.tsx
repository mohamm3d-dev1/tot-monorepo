import { StaticContent } from '@tot/ui';
import { setRequestLocale } from 'next-intl/server';

import { Title } from '@/common';
import { loadDataJson } from '@/libs';

// export const generateStaticParams = async () => {
//   const paths = ['terms-and-conditions', 'delivery-policy', 'return-policy'];

//   const locales = ['en', 'ar'];

//   return locales.flatMap((locale) =>
//     paths.map((path) => ({
//       locale,
//       path,
//     })),
//   );
// };

export const generateMetadata = async ({
  params,
}: {
  params: Promise<{
    locale: string;
    path: 'terms-and-conditions' | 'delivery-policy' | 'return-policy';
  }>;
}) => {
  const { path } = await params;

  const metadataMap = {
    'terms-and-conditions': {
      title: 'Terms and Conditions',
      description:
        'Read the terms and conditions governing the use of our platform, services, and policies.',
    },

    'delivery-policy': {
      title: 'Delivery Policy',
      description:
        'Learn about our delivery timelines, shipping process, and how we handle order shipments.',
    },

    'return-policy': {
      title: 'Return Policy',
      description:
        'Understand our return, refund, and exchange policies for a smooth shopping experience.',
    },
    'privacy-policy': {
      title: 'Privacy Policy',
      description:
        'Understand how we collect, use, and protect your personal data and your rights regarding your information.',
    },
  };

  return metadataMap[path];
};

const Page = async ({
  params,
}: {
  params: Promise<{
    locale: string;
    path: 'terms-and-conditions' | 'delivery-policy' | 'return-policy' | 'privacy-policy';
  }>;
}) => {
  const { path, locale } = await params;
  setRequestLocale(locale);
  const [content] = await loadDataJson<any>(['content.json']);
  const data = content[path][locale as 'en' | 'ar'];

  return (
    <div className='pb-4 md:pb-12'>
      <div className='mt-8 md:mt-12 mb-6'>
        <Title title={data.title} className='text-2xl! md:text-[32px]! mx-2' />
      </div>
      <StaticContent header={data.header} body={data.body} />
    </div>
  );
};

export default Page;
