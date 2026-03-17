'use client';
import React from 'react';
import { useSearchParams } from 'next/navigation';
import { useLocale, useTranslations } from 'next-intl';
import { ChevronLeft, ChevronRight, CircleUserRound, X } from 'lucide-react';

import { Link } from '@navigation';
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
  Button,
  Image,
  Sheet,
  SheetContent,
  SheetFooter,
  SheetHeader,
  useLoader,
  useQueryParams,
} from '@tot/ui';
import { usePathname, useRouter } from '@navigation';

import { LangSwitcher } from '../header/top-navigation/LangSwitcher';
import { signOut, useSession } from 'next-auth/react';
import { TNavMenu } from '@/ecommerce/modules/menu/lib';

interface MenuDrawerProps {
  data: {
    infoMenu: {
      title: string;
      link: string;
      icon: string;
    }[];
    logout: string;
  };
  open: boolean;
  setOpen: (open: boolean) => void;
  items?: TNavMenu[];
}
export const MenuDrawer = ({ data, open, setOpen, items }: MenuDrawerProps) => {
  const { showLoader } = useLoader();
  const locale = useLocale();
  const t = useTranslations('copyRights');
  const [openAccordion, setOpenAccordion] = React.useState<string>('');
  const { createQueryFromObject } = useQueryParams();
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const session = useSession();

  const isLoggedIn = session?.data?.isAuthorized === true;

  const onLogout = async () => {
    showLoader();
    await signOut({ callbackUrl: '/' });
  };

  return (
    <Sheet open={open} onOpenChange={setOpen}>
      <SheetContent
        side={locale === 'ar' ? 'left' : 'right'}
        className='bg-white w-[300px] sm:w-[380px] overflow-y-auto py-9 px-6 [&>button]:hidden'
        dir={locale === 'ar' ? 'rtl' : 'ltr'}
      >
        <SheetHeader className='flex flex-row justify-between pb-3 items-center'>
          {isLoggedIn ? (
            <Button
              aria-label='login'
              asChild
              className={`w-fit shadow-none rounded-lg bg-[#21145212] h-[38px] px-3`}
              onClick={() => setOpen(false)}
            >
              <Link href={'/profile'} prefetch={true}>
                <CircleUserRound />

                <p className='font-bold'>{session.data?.user?.firstName}</p>
              </Link>
            </Button>
          ) : (
            <Button
              aria-label='login'
              variant='ghost'
              onClick={() => {
                setOpen(false);
                createQueryFromObject({ auth: 'login' });
              }}
              className='bg-primary py-2 w-[162px] me-8 hover:bg-[#4d4375] px-3 transition-all font-bold text-base rounded-lg text-white'
            >
              {t('signIn')}
            </Button>
          )}

          <X color='#05001A99' size={20} onClick={() => setOpen(false)} />
        </SheetHeader>
        <div className='flex flex-col gap-1 py-2 border-y-[0.5px] border-[#00000033]'>
          <Accordion
            type='single'
            collapsible
            className='w-full'
            value={openAccordion}
            onValueChange={setOpenAccordion}
          >
            {items?.map((item, index) => {
              const hasChildren = item?.children && item?.children?.links?.length > 0;
              if (!hasChildren) {
                return (
                  <Link
                    href={item.url || '#'}
                    key={index}
                    onClick={() => setOpen(false)}
                    className='shadow-none font-bold text-sm text-primary justify-between p-3 h-[46px] hover:no-underline [&[data-state=open]>svg]:rotate-180 flex'
                    prefetch={true}
                  >
                    {item.label}
                  </Link>
                );
              }
              return (
                <AccordionItem key={index} value={`item-${index}`}>
                  <AccordionTrigger className='shadow-none font-bold text-sm text-primary justify-between p-3 h-[46px] hover:no-underline [&[data-state=open]>svg]:rotate-180'>
                    <span>{item?.label}</span>
                  </AccordionTrigger>
                  <AccordionContent className='p-0 border-t border-[#00000033]'>
                    <div className='flex flex-col gap-2'>
                      {item?.children?.links?.map((child, childIndex) => (
                        <Link
                          key={childIndex}
                          href={child?.url}
                          className='text-sm flex items-center justify-between text-[#05001ACC] p-3 hover:bg-gray-100 font-bold rounded transition-colors'
                          onClick={() => setOpen(false)}
                          prefetch={true}
                        >
                          <p> {child?.label}</p>
                          <ChevronLeft size={17} />
                        </Link>
                      ))}
                    </div>
                  </AccordionContent>
                </AccordionItem>
              );
            })}
          </Accordion>
        </div>
        <div className='flex flex-col gap-1 py-2'>
          {data.infoMenu.map((item, index) => (
            <Button
              asChild
              aria-label={item.title}
              key={index}
              className='shadow-none font-bold text-sm text-[#05001ACC] justify-between p-3 h-[46px]'
              onClick={() => setOpen(false)}
            >
              <Link href={item.link} prefetch={true}>
                <div className='flex gap-2 items-center'>
                  <Image src={item.icon} alt={item.title} width={24} height={24} />
                  <p>{item.title}</p>
                </div>
                {locale === 'en' ? <ChevronRight size={17} /> : <ChevronLeft size={17} />}
              </Link>
            </Button>
          ))}
        </div>
        <SheetFooter className='py-[18px] px-6 flex flex-col w-[300px] sm:w-[380px]'>
          <div className='border-y-[0.5px] py-2 border-[#00000033] w-full flex flex-col gap-2'>
            <LangSwitcher
              locale={locale}
              onChange={(url, newLocale) => router.push(url, { locale: newLocale })}
              pathname={pathname}
              searchParams={searchParams}
            />
            {isLoggedIn && (
              <Button
                aria-label={data.logout}
                className='shadow-none w-fit px-0'
                onClick={onLogout}
              >
                <Image src={'/images/side-nav/logout.svg'} alt={data.logout} />
                <p className='text-[#B12F30] text-sm font-bold'>{data.logout}</p>
              </Button>
            )}
          </div>

          <div className='text-xs justify-center pt-9 flex gap-1'>
            <p> {t('shortText')}</p>
            <a
              href='https://www.totplatform.com'
              target='_blank'
              className='underline text-primary'
            >
              {t('company')}
            </a>
          </div>
        </SheetFooter>
      </SheetContent>
    </Sheet>
  );
};
