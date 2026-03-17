'use client';

import { LucideIcon } from 'lucide-react';

import { RenderIcon } from '../atoms';

export interface InteractiveIconProps {
  icon: {
    src: string | LucideIcon;
    className?: string;
    alt: string;
  };
  onClick?: () => void;
  wrapperClassName?: string;
  size?: 'sm' | 'md' | 'lg';
}

export const InteractiveIcon = ({
  icon,
  onClick,
  wrapperClassName = '',
  size = 'md',
}: InteractiveIconProps) => {
  return (
    <div
      className={`rounded-xl lg:rounded-2xl flex items-center justify-center bg-white/70 backdrop-blur text-primary font-bold text-sm cursor-pointer p-1.5  shadow-[0px_3px_20px_0px_white/15] backdrop-blur-[4px] ${wrapperClassName}`}
      onClick={onClick}
    >
      {RenderIcon({
        className: icon.className,
        src: icon.src,
        size,
      })}
    </div>
  );
};
