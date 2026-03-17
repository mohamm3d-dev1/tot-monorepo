import { MiniImageCalloutCardProps } from './type';
import { CalloutBlock } from '@/common/molecules';
import { Link } from '@navigation';

export const MiniImageCalloutCard = ({ image, text, link }: MiniImageCalloutCardProps) => {
  return (
    <CalloutBlock
      image={{
        src: image,
        alt: text,
        className: 'h-full w-full',
        fallbackSrc: '/images/no-image.webp',
        imgClassName:
          'w-full h-full group-hover:scale-105 transition-transform duration-500 object-cover',
      }}
      wrapper={{
        className: 'rounded-lg',
      }}
      asLink={{
        linkTag: Link,
        href: link,
        linkClassName: 'relative overflow-hidden group rounded-lg',
      }}
      content={{
        WrapperClassName: () =>
          `inset-0 bg-linear-to-t from-primary/90 to-primary/20 absolute w-full h-full`,
        content: () => (
          <h2 className='font-bold bottom-4 text-center text-white left-1/2 translate-x-[-50%] text-lg absolute'>
            {text}
          </h2>
        ),
      }}
    />
  );
};
