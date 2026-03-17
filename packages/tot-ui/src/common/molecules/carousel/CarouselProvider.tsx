import React from 'react';
import { CarouselOption1, CarouselOption2 } from './options';

export interface ICarouselProviderProps {
  slides: Array<React.ReactNode>;
  className?: string;
  orientation?: 'horizontal' | 'vertical';
  align?: 'start' | 'center' | 'end';
  loop?: boolean;
  slideClassName?: string;
  option: 'option1' | 'option2';
}

export const CarouselProvider = (props: ICarouselProviderProps) => {
  const { orientation, option, slides, slideClassName, align = 'center', loop, className } = props;

  switch (option) {
    case 'option1':
      return (
        <CarouselOption1
          slides={slides}
          align={align}
          slideClassName={slideClassName}
          className={className}
          loop={loop}
          orientation={orientation}
        />
      );
    case 'option2':
      return (
        <CarouselOption2
          slides={slides}
          align={align}
          slideClassName={slideClassName}
          className={className}
          loop={loop}
          orientation={orientation}
        />
      );
  }
};
