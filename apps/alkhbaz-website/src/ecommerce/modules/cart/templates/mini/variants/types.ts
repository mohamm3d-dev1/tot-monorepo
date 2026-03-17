import { CartComponentProps } from '../../../lib/types/types';

export interface ISidebarDrawerProps {
  className?: string;
  contentMessage: string;
  header?: {
    title?: string;
    icon?: string;
    dpDateCalender?: {
      title: string;
      value: string;
      format?: (date: Date) => string;
    };
  };
  footer?: {
    checkoutButton?: {
      onClick: () => void;
      label: string;
      asChild?: () => React.ReactNode;
    };
    cartButton?: {
      onClick: () => void;
      label: string;
      asChild?: () => React.ReactNode;
    };
  };
}

export type ICombinedSidebarDrawerProps = CartComponentProps<ISidebarDrawerProps>;

export interface IDrawerProps {
  className?: string;
}

export type ICombinedDrawerProps = CartComponentProps<IDrawerProps>;
