export interface ContactUsProps {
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

export interface ContactUsCardProps {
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
