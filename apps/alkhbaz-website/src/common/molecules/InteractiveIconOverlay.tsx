'use client';

import { InteractiveIcon, InteractiveIconProps } from './InteractiveIcon';

export interface InteractiveIconOverlayProps extends Omit<InteractiveIconProps, 'className'> {
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
  showOnHover?: boolean;
  overlayClassName?: string;
}

export const InteractiveIconOverlay = ({
  position = 'top-right',
  showOnHover = position === 'center',
  overlayClassName = '',
  ...interactiveIconProps
}: InteractiveIconOverlayProps) => {
  const positionClasses = {
    'top-left': 'top-2 end-2 xl:top-4 xl:end-4',
    'top-right': 'top-2 start-2 xl:top-4 xl:start-4',
    'bottom-left': 'bottom-2 end-2 xl:bottom-4 xl:end-4',
    'bottom-right': 'bottom-2 start-2 xl:bottom-4 xl:start-4',
    center: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2',
  };

  const hoverClasses = showOnHover ? 'opacity-0 group-hover:opacity-100 transition-opacity' : '';

  return (
    <div
      className={`absolute z-10 ${positionClasses[position]} ${hoverClasses} ${overlayClassName}`}
    >
      <InteractiveIcon {...interactiveIconProps} />
    </div>
  );
};
