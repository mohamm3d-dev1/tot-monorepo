'use client';

import React from 'react';
import { LucideIcon } from 'lucide-react';

import { Image } from '@tot/ui';

export interface BadgeProps {
  text: {
    text: React.ReactNode;
    className?: string;
  };
  wrapperClassName?: string;
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right';
  icon?: {
    src: string | LucideIcon;
    position?: 'left' | 'right';
    className?: string;
  };
}

export const Badge = ({ text, wrapperClassName = '', icon, position }: BadgeProps) => {
  function renderIcon(i?: string | LucideIcon) {
    if (!i) return null;

    const iconClasses = `shrink-0 ${icon?.position === 'left' ? 'mr-1' : 'ml-1'} ${icon?.className}`;

    if (typeof i === 'string') {
      return (
        <Image
          className={iconClasses}
          src={i}
          alt='icon'
          width={16}
          height={16}
          imgClassName='w-4 h-4'
        />
      );
    }

    return React.createElement(i, {
      size: 16,
      className: iconClasses,
    });
  }

  const getPositionClasses = () => {
    if (!position) return '';

    const positions = {
      'top-left': 'absolute top-2 end-1 xl:top-4 xl:end-4',
      'top-right': 'absolute top-2 start-1 xl:top-4 xl:start-4',
      'bottom-left': 'absolute bottom-2 end-1 xl:bottom-4 xl:end-4',
      'bottom-right': 'absolute bottom-2 start-1 xl:bottom-4 xl:start-4',
    };

    return positions[position];
  };

  return (
    <div className={`${getPositionClasses()} z-5`}>
      <div
        className={`inline-flex items-center xl:px-3 px-0 md:px-2 py-1 rounded text-white font-bold text-sm ${wrapperClassName}`}
      >
        {icon && icon.position === 'left' && renderIcon(icon.src)}
        <span className={`${text.className}`}>{text.text}</span>
        {icon && icon.position === 'right' && renderIcon(icon.src)}
      </div>
    </div>
  );
};
