'use client';
import { Link } from '@navigation';
import { Breadcrumb } from '@/common';
import { useTranslations } from 'next-intl';
import { CareerDetailsContainer } from './details';

const data = {
  address: 'القاهرة الجديدة-المعادي',
  description:
    'نبحث عن طباخ ماهر لوريم ايبسوم نبحث عن طباخ ماهر لوريم ايبسوم نبحث عن طباخ ماهر لوريم ايبسوم نبحث عن طباخ ماهر لوريم ايبسومنبحث عن طباخ ماهر لوريم ايبسوم نبحث عن طباخ ماهر لوريم ايبسوم',
  advantage: 'تأمين صحي & اجتماعي  ',
  condition: 'يشترط خبرة في ادارة المصانع',
};
export const CareerDetails = () => {
  const t = useTranslations('careers');
  const items = [
    {
      title: t('home'),
      url: '/',
      active: false,
    },
    {
      title: t('jobs'),
      url: '/careers ',
      active: false,
    },
    {
      title: 'مشرف انتاج',
      url: '',
      active: true,
    },
  ];
  return (
    <div className='flex flex-col gap-6 my-6'>
      <Breadcrumb linkTag={Link} items={items} />
      <CareerDetailsContainer
        address={data?.address}
        advantage={data?.advantage}
        condition={data?.condition}
        description={data?.description}
      />
    </div>
  );
};
