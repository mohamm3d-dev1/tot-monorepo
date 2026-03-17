import { MiniImageCalloutCard } from '@/common/organisms';
import { MiniImageCalloutCardWithIdProps } from '@/common/organisms/callout-variants/mini-image-callout-card/type';

type TComposedCalloutCardContainerProps = {
  items: MiniImageCalloutCardWithIdProps[];
};
export const ComposedCalloutCardsContainer = ({ items }: TComposedCalloutCardContainerProps) => {
  return (
    <div className='lg:w-1/2 grid grid-cols-3 gap-2 lg:gap-4'>
      {items?.map((category) => (
        <MiniImageCalloutCard
          image={category?.image || '/images/no-image.webp'}
          link={category?.link}
          text={category?.text}
          key={category?.id}
        />
      ))}
    </div>
  );
};
