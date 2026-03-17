import { FeatureHighlightsProps } from './type';
import { FeatureHighlightsCarousel } from '../feature-highlight-carousel';
import { FeatureHighlightsCard } from '@/common';
import { Title } from '@/common/organisms/Title';

export const FeatureHighlights = ({ data }: FeatureHighlightsProps) => {
  return (
    <div className={`flex flex-col pb-0 gap-4 lg:gap-8 ${data.wrapperClassName}`}>
      <Title title={data?.title.text} className={data?.title.className} />
      <>
        <div className='hidden lg:grid grid-cols-4 gap-4 container'>
          {data.items.map((item, index) => (
            <FeatureHighlightsCard
              key={index}
              imgSrc={item.imgSrc}
              content={item.content}
              button={item.button}
            />
          ))}
        </div>
        <FeatureHighlightsCarousel items={data.items} />
      </>
    </div>
  );
};
