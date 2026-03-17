export interface BookCateringProps {
  data: {
    title: string;
    items: {
      text: {
        text?: string;
        className?: string;
      };
      icon: {
        icon: string;
        className?: string;
      };
      href: string;
    }[];
  }[];
}

export interface BookCateringCardProps {
  item: {
    title: string;
    items: {
      text: {
        text?: string;
        className?: string;
      };
      icon: {
        icon: string;
        className?: string;
      };
      href: string;
    }[];
  };
}
