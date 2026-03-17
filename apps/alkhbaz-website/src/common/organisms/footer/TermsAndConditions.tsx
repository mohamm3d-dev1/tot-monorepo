'use client';
import { Link } from '@/i18n/navigation';
import { useTranslations } from 'next-intl';

interface TermsAndConditionsProps {
  data: {
    links: {
      label: string;
      url: string;
    }[];
  };
}

export const TermsAndConditions = ({ data }: TermsAndConditionsProps) => {
  const t = useTranslations('copyRights');

  return (
    <div className='pt-4 pb-10 lg:py-4 bg-primary gap-3 flex flex-col items-center justify-center w-full max-sm:px-2'>
      <div className='flex gap-4'>
        {data.links.map((link) => (
          <Link key={link.label} href={link.url} className='text-white text-sm underline'>
            {link.label}
          </Link>
        ))}
      </div>
      <div className='text-white text-sm flex gap-3 flex-col text-center lg:flex-row'>
        <p> {t('text')}</p>
        <p dir='ltr'>
          <span>{t('year')} </span>
          <a href='https://www.totplatform.com' target='_blank' className='underline'>
            {t('company')}
          </a>
        </p>
      </div>
    </div>
  );
};
