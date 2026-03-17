export interface BookDesignProps {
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

export interface BookDesignCardProps {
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
