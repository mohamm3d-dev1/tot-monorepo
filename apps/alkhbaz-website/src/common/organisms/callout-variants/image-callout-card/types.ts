export interface ImageCalloutCardProps {
  wrapperClassName?: string;
  imgSrc: string;
  overlayContent: {
    wrapperClassName?: string;
    title?: {
      text?: string;
      className?: string;
    };
    description: {
      text?: string;
      className?: string;
    };
    actions?: {
      wrapperClassName?: string;
      buttons: {
        text: string;
        url: string;
        className?: string;
        icon?: string;
      }[];
    };
  };
}
