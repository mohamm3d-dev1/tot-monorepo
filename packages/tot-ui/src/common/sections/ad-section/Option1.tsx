import React from "react";
import { IAdProps1 } from "./types";
import { Button, Image } from "../../atoms";
import { Check } from "lucide-react";
import { Link } from "../../../i18n/navigation";

export const Option1 = ({ content }: { content: IAdProps1 }) => {
  const { title, features, imgSrc, cta1, cta2, href1, href2 } = content;
  return (
    <section className="bg-primary-200">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-2 items-center w-full gap-8">
          <div className="flex flex-col items-center  gap-6 order-1 lg:order-0 pb-6 ">
            <h1 className="text-[32px] text-center lg:text-[64px] font-bold text-black mb-4">
              {title}
            </h1>

            <div className="flex flex-col gap-2  ">
              {features.map((text, index) => (
                <div key={index} className="flex  gap-10 items-center">
                  <div className="rounded-full bg-still-white w-8 h-8 flex items-center justify-center border border-primary text-primary">
                    <Check size={24} />
                  </div>
                  <p className="text-black font-bold">{text}</p>
                </div>
              ))}
            </div>
            <div className="flex  gap-4">
              <Button
                asChild
                aria-label={cta1}
                className={`rounded-full font-bold px-6 h-12`}
              >
                <Link href={href1}>{cta1}</Link>
              </Button>
              <Link
                href={href2}
                aria-label={cta2}
                className={`rounded-full bg-white border border-black flex justify-center items-center font-bold px-6 h-12`}
              >
                {cta2}
              </Link>
            </div>
          </div>
          <div className="flex items-center justify-center order-0 lg:order-1">
            <Image src={imgSrc} alt={title} className="object-contain" />
          </div>
        </div>
      </div>
    </section>
  );
};
