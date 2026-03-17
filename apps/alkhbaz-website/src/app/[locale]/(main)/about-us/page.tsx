import { About } from '@/modules';

import { loadDataJson } from '@/libs';

export const metadata = {
  title: 'About Us | Alkhbaz',
};

interface Props {
  params: Promise<{ locale: string }>;
  searchParams: Promise<any>;
}

const Page = async ({ params }: Props) => {
  const locale = (await params).locale as 'en' | 'ar';
  const [about] = await loadDataJson<any>(['about.json']);

  return (
    <About downloadBanner={about[locale].downloadBanner} whyUsData={about[locale].whyChooseUs} />
  );
};

export default Page;
