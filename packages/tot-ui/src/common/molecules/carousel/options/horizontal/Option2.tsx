"use client";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "../../../../atoms/carousel";
import { ICarouselProviderProps } from "../../CarouselProvider";
import { cn } from "../../../../../utils";
import { useEffect, useState } from "react";

export const Option2 = ({
  slides,
  align,
  className,
  loop,
  orientation,
}: Omit<ICarouselProviderProps, "option">) => {
  const [api, setApi] = useState<CarouselApi>();
  const [current, setCurrent] = useState(0);
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!api) return;

    setCount(api.scrollSnapList().length);
    setCurrent(api.selectedScrollSnap() + 1);

    api.on("select", () => {
      setCurrent(api.selectedScrollSnap() + 1);
    });
  }, [api]);

  return (
    <div className="relative">
      <Carousel
        opts={{
          align,
          loop,
        }}
        setApi={setApi}
        orientation={orientation}
        className={cn(className)}
      >
        <CarouselContent className="min-w-xl">
          {slides.map((slide, index) => (
            <CarouselItem key={index}>{slide}</CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="flex flex-col gap-2 items-center mt-8">
        <div
          className="flex items-center justify-center gap-6 text-pagination-bullet-color text-sm"
          style={{ minWidth: `${count * 40}px` }}
        >
          {Array.from({ length: count }, (_, i) => (
            <span
              key={i}
              onClick={() => api?.scrollTo(i)}
              className={cn(
                "cursor-pointer transition-all duration-300",
                i + 1 === current
                  ? "font-bold text-pagination-bullet-active-color"
                  : "text-pagination-bullet-color",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          ))}
        </div>

        <div
          className="relative flex items-center justify-center h-[1px] bg-pagination-bullet-color rounded-full"
          style={{ width: `${count * 40}px` }}
        >
          <div
            className="absolute h-1 w-10 bg-pagination-bullet-active-color rounded-full transition-all duration-300"
            style={{
              left: `${(current - 1) * 40}px`,
            }}
          />
        </div>
      </div>
    </div>
  );
};
