export interface FeatureHighlightsCarouselProps {
  items: {
    imgSrc: string;
    content: {
      title: {
        text?: string;
        className?: string;
      };
      description: {
        text?: string;
        className?: string;
      };
    };
    button?: {
      text: string;
      url: string;
      icon?: string;
    };
  }[];
}
