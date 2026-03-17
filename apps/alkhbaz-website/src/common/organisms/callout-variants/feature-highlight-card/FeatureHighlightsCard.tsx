'use client';
import { FeatureHighlightsCardProps } from './type';
import { ButtonWithIcon, CalloutBlock } from '@/common';
import { Link } from '@navigation';

export const FeatureHighlightsCard = ({ imgSrc, content, button }: FeatureHighlightsCardProps) => {
  return (
    <CalloutBlock
      image={{
        src: imgSrc,
        alt: content.title.text,
        className: 'w-full h-full',
        imgClassName: 'w-full h-full group-hover:scale-110 transition-transform duration-500',
      }}
      wrapper={{
        className: 'min-h-[120px] lg:min-h-[250px]',
      }}
      content={{
        WrapperClassName: (isHovered) =>
          `bg-linear-to-t from-black/80 ${isHovered ? 'to-black/50' : 'to-black/30'}`,
        content: (isHovered) => (
          <div className='absolute bottom-0 left-0 p-2 lg:px-4 lg:py-6'>
            {content && (
              <>
                {content.title.text && (
                  <h1
                    className={`text-[14px] lg:text-2xl font-bold line-clamp-2 ${content.title.className}`}
                  >
                    {content.title.text}
                  </h1>
                )}
                {content.description.text && (
                  <p
                    className={`my-2 lg:mb-4 text-xs lg:text-base line-clamp-2 ${content.description.className}`}
                  >
                    {content.description.text}
                  </p>
                )}
              </>
            )}

            {button && (
              <ButtonWithIcon
                button={{
                  'aria-label': button.text,
                  text: button.text,
                }}
                icon={{
                  src: button.icon || '',
                  size: 'md',
                }}
                asLink={{
                  linkTag: Link,
                  href: button?.url || '/',
                  className:
                    'inline-flex lg:hidden gap-2 items-center rounded-md text-xs py-1.5 hover:bg-[#d3d0dc] bg-white text-primary px-2  font-medium transition-colors ',
                }}
              />
            )}

            {isHovered && button && (
              <ButtonWithIcon
                button={{
                  'aria-label': button.text,
                  text: button.text,
                }}
                icon={{
                  src: button.icon || '',
                  size: 'md',
                }}
                asLink={{
                  linkTag: Link,
                  href: button?.url || '/',
                  className:
                    'hidden lg:inline-flex gap-2 items-center rounded-lg text-base hover:bg-[#d3d0dc] bg-white text-primary px-4 py-2 font-medium transition-colors ',
                }}
              />
            )}
          </div>
        ),
      }}
    />
  );
};
