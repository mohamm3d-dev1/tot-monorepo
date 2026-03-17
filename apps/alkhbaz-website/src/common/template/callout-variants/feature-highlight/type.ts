import { FeatureHighlightsCardProps } from '@/common/organisms/callout-variants';

export interface FeatureHighlightsProps {
  data: {
    title: {
      text: string;
      className?: string;
    };
    items: FeatureHighlightsCardProps[];
    wrapperClassName?: string;
  };
}
