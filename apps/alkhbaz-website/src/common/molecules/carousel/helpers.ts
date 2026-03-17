import { CarouselApi } from '@tot/ui';
import { useEffect, useState } from 'react';

export const useCarouselComponentHelpers = (autoScroll: boolean = false) => {
  const [api, setApi] = useState<CarouselApi | null>(null);
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    const onSelect = () => setCurrent(api.selectedScrollSnap() + 1);

    api.on('select', onSelect);

    return () => {
      api.off('select', onSelect);
    };
  }, [api]);

  useEffect(() => {
    if (!api || count <= 1 || !autoScroll) return;

    const interval = setInterval(() => {
      const currentIndex = api.selectedScrollSnap();
      const nextIndex = (currentIndex + 1) % count;
      api.scrollTo(nextIndex);
    }, 5000);

    return () => clearInterval(interval);
  }, [api, count, autoScroll]);

  const scrollTo = (index: number) => api?.scrollTo(index);
  const scrollNext = () => api?.scrollNext();
  const scrollPrev = () => api?.scrollPrev();

  return {
    api,
    setApi,
    current,
    count,
    scrollTo,
    scrollNext,
    scrollPrev,
  };
};
