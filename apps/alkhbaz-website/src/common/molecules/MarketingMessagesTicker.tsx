'use client';

import AutoScroll from 'embla-carousel-auto-scroll';
import useEmblaCarousel from 'embla-carousel-react';
import React, { memo, useEffect, useRef } from 'react';
import { useLocale } from 'next-intl';

type PropType = {
  items: string[];
  direction?: 'forward' | 'backward';
  containerClassName?: string;
  itemClassName?: string;
  autoScroll?: boolean; // control auto sliding
};

const MarketingMessagesTickerComponent: React.FC<PropType> = ({
  items,
  direction = 'forward',
  containerClassName,
  itemClassName,
  autoScroll = true,
}) => {
  const locale = useLocale();

  const autoScrollPluginRef = useRef<any>(null);

  const [emblaRef, emblaApi] = useEmblaCarousel(
    {
      loop: true,
      dragFree: false,
      containScroll: false,
      direction: locale === 'en' ? 'ltr' : 'rtl',
    },
    [
      AutoScroll({
        playOnInit: false,
        speed: 1.5,
        stopOnInteraction: false,
        stopOnMouseEnter: false,
        stopOnFocusIn: false,
        direction,
      }),
    ],
  );

  useEffect(() => {
    if (emblaApi) {
      autoScrollPluginRef.current = emblaApi.plugins()?.autoScroll;
    }
  }, [emblaApi]);

  useEffect(() => {
    const plugin = autoScrollPluginRef.current;
    if (!plugin) return;

    if (autoScroll) {
      plugin.play();
    } else {
      plugin.stop();
    }
  }, [autoScroll]);

  return (
    <div className={`embla overflow-hidden ${containerClassName}`}>
      <div className='embla__viewport' ref={emblaRef}>
        <div className='embla__container flex'>
          {[...items, ...items, ...items, ...items, ...items].map((para, index) => (
            <div className={`${itemClassName} embla__slide shrink-0 px-6`} key={index}>
              <p className='w-full text-sm lg:text-base'>{para}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export const MarketingMessagesTicker = memo(MarketingMessagesTickerComponent);
