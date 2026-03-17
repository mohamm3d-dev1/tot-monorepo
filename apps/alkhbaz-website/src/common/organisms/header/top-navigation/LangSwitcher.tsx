'use client';
import { defaultLocales } from '@/helpers/utils';
import { Button, Image, Utils } from '@tot/ui';

interface LocaleItem {
  locale: string;
  label: string;
  icon?: string;
}

interface ILangSwitcherProps {
  className?: string;
  locales?: [LocaleItem, LocaleItem];
  locale: string;
  onChange: (url: string, locale: string) => void;
  pathname?: string;
  searchParams?: any;
}

export const LangSwitcher = ({
  className,
  locales,
  locale,
  onChange,
  pathname,
  searchParams,
}: ILangSwitcherProps) => {
  const newLocales = locales ? locales : defaultLocales;
  const nextLocale = newLocales[0].locale === locale ? newLocales[1] : newLocales[0];

  const handleClick = () => {
    const query = { ...Object.fromEntries(searchParams?.entries()) };
    const url = `${pathname}${Utils.generateQueryString(query)}`;
    onChange(url, nextLocale.locale);
  };

  return (
    <div className='justify-end'>
      <Button
        onClick={handleClick}
        variant='ghost'
        aria-label='Language'
        className={`flex gap-2 text-darkblue font-normal text-md items-center p-0 ${className ?? ''}`}
      >
        {nextLocale.icon && (
          <Image src={nextLocale.icon} alt={nextLocale.label} width={24} height={24} />
        )}
        <span className='text-sm font-normal'>{nextLocale.label}</span>
      </Button>
    </div>
  );
};
