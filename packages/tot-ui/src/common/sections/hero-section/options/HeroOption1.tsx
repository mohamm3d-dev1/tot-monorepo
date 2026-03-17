import { IHeroProps1 } from "../types";
import { Button, Svg } from "../../../atoms";
import { Link } from "../../../../i18n/navigation";

export const HeroOption1 = ({ content }: { content: IHeroProps1 }) => {
  const {
    mobileBgImage,
    desktopBgImage,
    title,
    description,
    cta,
    href,
    socialLinks,
    sessionStatus,
  } = content;
  return (
    <section
      className="responsive-hero bg-center bg-no-repeat scale-x-[-1] rtl:scale-x-[1]"
      style={{
        backgroundSize: "100% 100%",
        backgroundImage: `url(${mobileBgImage})`,
      }}
    >
      <style>
        {`
          @media (min-width: 1024px) {
            .responsive-hero {
              background-image: url('${desktopBgImage}') !important;
            }
          }
        `}
      </style>
      <div className="container min-h-[600px] flex flex-col-reverse justify-end gap-4 items-center  lg:flex-row scale-x-[-1] rtl:scale-x-[1]">
        <div className="flex  text-center w-full lg:justify-center  pt-6 max-w-[495px] flex-col items-center text-white gap-2 lg:gap-4">
          <h1 className="text-[36px] lg:text-[64px] text-center font-bold leading-[130%] tracking-[0.35px] lg:tracking-[0.51px]">
            {title}
          </h1>
          {cta ? (
            sessionStatus === false || true ? (
              sessionStatus && (
                <>
                  <p className="font-bold leading-[150%]">{description}</p>
                  <Button
                    aria-label="register"
                    variant="ghost"
                    asChild
                    className="bg-white text-black text-lg px-6 h-12 rounded-full font-bold"
                  >
                    <Link href={href || ""}> {cta}</Link>
                  </Button>
                </>
              )
            ) : (
              <>
                <p className="font-bold leading-[150%]">{description}</p>
                <Button
                  aria-label="register"
                  variant="ghost"
                  asChild
                  className="bg-white text-black text-lg px-6 h-12 rounded-full font-bold"
                >
                  <Link href={href || ""}> {cta}</Link>
                </Button>
              </>
            )
          ) : null}
        </div>
      </div>
      <div className="absolute bottom-0 bg-white w-fit left-4 lg:left-20  rounded-ss-2xl rounded-se-2xl mx-auto scale-x-[-1] rtl:scale-x-[1]">
        <div className="flex items-center justify-center gap-6 lg:gap-[33px] bg-secondary  p-4  w-fit">
          {socialLinks.map((link, index) => (
            <a href={link.url} key={index} target="_blank">
              <Svg svg={link.icon} width={24} height={24} />
            </a>
          ))}
        </div>
      </div>
    </section>
  );
};
