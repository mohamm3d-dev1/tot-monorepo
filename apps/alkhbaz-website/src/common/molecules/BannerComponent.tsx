'use client';

import { GetComponentProps } from '@/helpers/types-utils';
import { CalloutBlock, CalloutBlockProps } from './CalloutBlock';
import { Image } from '@tot/ui';

type BannerComponentProps = Omit<CalloutBlockProps, 'image'> & {
  image: GetComponentProps<typeof Image>;
  ratio?: {
    mobile: string;
    desktop: string;
  };
};

export const BannerComponent = ({
  image,
  content,
  asLink,
  ratio,
  wrapper,
}: BannerComponentProps) => {
  const mobileRatio = ratio?.mobile || 'aspect-25/9';
  const desktopRatio = ratio?.desktop || 'aspect-25/9';

  return (
    <CalloutBlock
      image={{
        ...image,
        src: image?.src || '',
        className: `w-full ${mobileRatio} lg:${desktopRatio} overflow-hidden ${image?.className}`,
      }}
      content={content}
      asLink={asLink}
      wrapper={{
        ...wrapper,
        className: `${wrapper?.className} ${mobileRatio} lg:${desktopRatio}`,
      }}
    />
  );
};
