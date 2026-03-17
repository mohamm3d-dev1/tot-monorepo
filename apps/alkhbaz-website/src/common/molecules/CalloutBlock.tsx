'use client';
import React from 'react';

import { Image } from '@tot/ui';
import { GetComponentProps } from '@/helpers/types-utils';

export interface CalloutBlockProps {
  image?: GetComponentProps<typeof Image>;
  wrapper?: {
    className?: string;
    onMouseEnter?: () => void;
    onMouseLeave?: () => void;
  };
  content: {
    content: (isHovered: boolean) => React.ReactNode;
    WrapperClassName?: (isHovered: boolean) => string;
  };
  asLink?: {
    linkTag: any;
    linkClassName?: string;
    href: string;
  };
}

export const CalloutBlock = ({ image, wrapper, content, asLink }: CalloutBlockProps) => {
  const [isHovered, setIsHovered] = React.useState(false);

  const handleMouseEnter = () => {
    setIsHovered(true);
    wrapper?.onMouseEnter?.();
  };

  const handleMouseLeave = () => {
    setIsHovered(false);
    wrapper?.onMouseLeave?.();
  };

  const commonProps = {
    className: `w-full group relative text-white rounded-lg overflow-hidden ${wrapper?.className}`,
    onMouseEnter: handleMouseEnter,
    onMouseLeave: handleMouseLeave,
  };

  const children = (
    <>
      {image && (
        <Image
          {...image}
          src={image?.src || '/images/no-image.webp'}
          alt={image?.alt ?? ''}
          imgClassName={
            image.imgClassName ||
            'w-full h-full group-hover:scale-110 transition-transform duration-500'
          }
        />
      )}
      <div
        className={`inset-0 absolute w-full h-full ${content.WrapperClassName ? content.WrapperClassName(isHovered) : ''}`}
      >
        {content?.content(isHovered)}
      </div>
    </>
  );

  if (asLink) {
    const LinkComponent = asLink.linkTag;
    return (
      <LinkComponent
        {...commonProps}
        className={`${commonProps.className} ${asLink.linkClassName || ''}`}
        href={asLink.href}
      >
        {children}
      </LinkComponent>
    );
  } else return <div {...commonProps}>{children}</div>;
};
