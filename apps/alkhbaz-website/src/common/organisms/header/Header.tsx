import { MarketingMessagesTicker } from '@/common/molecules';
import { InfoBar } from './top-navigation';
import { AuthHeader } from './AuthHeader';
import { HeaderTrackHeight } from './HeaderTrackHeight';
import { MainNav } from './main-nav/MainNav';
import { Suspense } from 'react';
import { CategoriesNavList } from './main-nav/CategoriesNavList';
import { NavigationMenuSkeleton } from '@/common/skeleton';
interface HeaderProps {
  data: {
    infobar: string[];
    topNav: string[];
    navigationMenu: {
      label: string;
      url: string;
      children?: {
        label: string;
        url: string;
        img: string;
        links: { label: string; url: string }[];
      };
    }[];
  };
  locale: string;
}

export const Header = async ({ data, locale }: HeaderProps) => {
  return (
    <div className='print:hidden'>
      <MarketingMessagesTicker
        containerClassName='bg-[#C89F70] h-10 lg:h-12 items-center flex'
        items={data.infobar}
        autoScroll
      />
      <InfoBar locale={locale} data={data.topNav} />
      <HeaderTrackHeight mainNav={<MainNav />}>
        <Suspense fallback={<NavigationMenuSkeleton />}>
          <CategoriesNavList
            locale={locale}
            navMenuItemParser={(items) => [...(data?.navigationMenu ?? {}), ...items]}
          />
        </Suspense>
      </HeaderTrackHeight>
      <AuthHeader locale={locale} />
    </div>
  );
};
