import useEmblaCarousel from 'embla-carousel-react';

type UseCarouselParameters = Parameters<typeof useEmblaCarousel>;
export type CarouselOptions = UseCarouselParameters[0];
export type CarouselPlugin = UseCarouselParameters[1];

export type DivWithRef = React.HTMLAttributes<HTMLDivElement> & React.RefAttributes<HTMLDivElement>;

export interface CarouselProps {
  opts?: CarouselOptions;
  plugins?: CarouselPlugin;
  orientation?: 'horizontal' | 'vertical';
  autoScroll?: boolean;
}

export interface CarouselComponentProps {
  carousel?: DivWithRef & CarouselProps;

  config?: CarouselProps;

  carouselContent?: DivWithRef;

  carouselItem?: DivWithRef;

  items: React.ReactNode[];

  slide?: {
    wrapperClassName?: string;
    className?: string;
    activeClassName?: string;
  };

  pagination?: {
    wrapperClassName?: string;
    next?: {
      children?: React.ReactNode;
      buttonClassName?: string;
    };
    prev?: {
      children?: React.ReactNode;
      buttonClassName?: string;
    };
  };
}
