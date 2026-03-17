import { BadgeProps } from '@/common/atoms/Badge';
import { InteractiveIconOverlayProps } from '@/common/molecules/InteractiveIconOverlay';
import { GDTO } from '@tot/core';

export interface ProductCardO1Props {
  product: GDTO.IProductDTO;
  wrapperClassName?: string;
  noImgSrc: string;
  badges?: Array<BadgeProps>;
  wishList: Omit<InteractiveIconOverlayProps, 'icon'> & {
    icon: {
      icon: InteractiveIconOverlayProps['icon'];
      activeIcon: InteractiveIconOverlayProps['icon'];
    };
    onNonUser: () => void;
    isAuthenticated: boolean;
  };
  locale: string;
  link: {
    linkTag: any;
    className?: string;
    href: (product: GDTO.IProductDTO) => string;
  };
  onRedirect?: () => void;
  deliveryDate: string;
}
