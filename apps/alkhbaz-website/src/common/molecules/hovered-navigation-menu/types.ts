export interface HoverMenuItem {
  label: (isHovered: boolean) => React.ReactNode;
  children?: React.ReactNode;
  wrapperClassName?: string;
  labelClassName?: string;
  childrenWrapperClassName?: string;
}

export interface HoveredNavigationMenuProps {
  items: Array<HoverMenuItem>;
  wrapperClassName?: string;
}
