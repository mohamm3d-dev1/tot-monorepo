'use client';
import { Button, RichHtml } from '@tot/ui';
import { useLocale } from 'next-intl';

import { ImageCalloutCardProps } from './types';
import { CalloutBlock } from '@/common/molecules';
import { Link } from '@navigation';

export const ImageCalloutCard = ({
  imgSrc,
  overlayContent,
  wrapperClassName,
}: ImageCalloutCardProps) => {
  const locale = useLocale();
  if (overlayContent?.actions && overlayContent?.actions?.buttons?.length > 2) {
    throw new Error('Only 2 buttons are allowed in ImageCalloutCard');
  }
  return (
    <CalloutBlock
      image={{
        src: imgSrc ?? '/images/no-image.webp',
        alt: overlayContent?.title?.text,
        className: `w-full h-full ${locale === 'en' ? 'scale-x-[-1]' : ''}`,
        imgClassName: 'w-full h-full',
        fallbackSrc: '/images/no-image.webp',
      }}
      wrapper={{
        className: 'rounded- h-full',
      }}
      content={{
        content: () => (
          <div
            className={`absolute top-0 flex w-full px-3 py-7 inset-0 lg:px-8 xl:py-14 ${wrapperClassName}`}
          >
            <div className='bg-[#FFFCFEE5] h-full rounded-xl p-2'>
              <div
                className={`flex flex-col justify-center h-full w-full border rounded-lg border-primary px-4 ${overlayContent?.wrapperClassName}`}
              >
                {overlayContent && (
                  <>
                    {overlayContent?.title?.text && (
                      <h1
                        className={`text-xl md:text-[25px] xl:text-[40px] font-bold text-primary ${overlayContent?.title?.className}`}
                      >
                        {overlayContent?.title?.text}
                      </h1>
                    )}

                    {overlayContent?.description?.text && (
                      <RichHtml
                        className={`editor text-sm md:text-lg xl:text-[24px] text-primary my-2 lg:my-3 ${overlayContent?.description?.className}`}
                        content={overlayContent.description.text}
                      />
                    )}
                  </>
                )}

                {overlayContent.actions && (
                  <div
                    className={`flex gap-2 lg:gap-4 md:flex-col items-center ${overlayContent?.actions?.wrapperClassName}`}
                  >
                    {overlayContent?.actions?.buttons.map((button, index) => (
                      <Button
                        key={index}
                        className={`bg-primary w-fit hover:bg-[#4d4375] px-6 transition-all font-bold h-7 lg:h-10 text-xs lg:text-base rounded-md text-white ${button.className}`}
                        aria-label={button.text}
                        asChild
                      >
                        <Link href={button.url} prefetch={true}>
                          {button.text}
                        </Link>
                      </Button>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        ),
      }}
    />
  );
};
