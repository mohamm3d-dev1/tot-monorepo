"use client";
import {
  Carousel,
  CarouselApi,
  CarouselContent,
  CarouselItem,
} from "../../../../atoms/carousel";
import { cn } from "../../../../../utils";
import { useEffect, useState } from "react";
import { ICarouselProviderProps } from "../../CarouselProvider";

export const Option1 = ({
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
    <div className="relative w-full">
      <Carousel
        opts={{
          align,
          loop,
        }}
        setApi={setApi}
        orientation={orientation}
        className={cn("w-full", className)}
      >
        <CarouselContent className="min-w-xl h-[600px]">
          {slides.map((slide, index) => (
            <CarouselItem key={index} className="w-full">
              {slide}
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>

      <div className="absolute left-4 top-1/2 -translate-y-1/2 flex items-center gap-6">
        <div
          className="relative w-[1px] bg-[#CDCDCD] rounded-full flex items-center justify-center"
          style={{ height: `${count * 40}px` }}
        >
          <div
            className="absolute left-1/2 -translate-x-1/2 w-1 h-10 bg-white rounded-full transition-all duration-300"
            style={{
              top: `${(current - 1) * 40}px`,
            }}
          />
        </div>
        <div
          className="flex flex-col justify-center items-center gap-6 text-white text-sm"
          style={{ height: `${count * 40}px` }}
        >
          {Array.from({ length: count }, (_, i) => (
            <span
              key={i}
              onClick={() => api?.scrollTo(i)}
              className={cn(
                "cursor-pointer transition-all duration-300",
                i + 1 === current ? "font-bold text-white" : "text-[#CDCDCD]",
              )}
            >
              {String(i + 1).padStart(2, "0")}
            </span>
          ))}
        </div>
      </div>
    </div>
  );
};
