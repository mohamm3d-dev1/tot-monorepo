'use client';
import React from 'react';
import { LucideIcon } from 'lucide-react';

import { Image } from '@tot/ui';

export interface IRenderIconProps {
  src: string | LucideIcon;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  width?: number;
  height?: number;
  alt?: string;
}

export const RenderIcon = ({
  src,
  className,
  size = 'sm',
  height,
  width,
  alt = 'icon',
}: IRenderIconProps) => {
  const iconSizeClasses = {
    sm: 'size-4 lg:size-6',
    md: 'size-5 lg:size-9',
    lg: 'size-6 lg:size-10',
  };
  if (typeof src === 'string') {
    return (
      <Image
        className={`${size && (!width || !height) && iconSizeClasses[size]} ${className || ''}`}
        imgClassName='w-full h-full'
        src={src}
        height={height ?? 32}
        width={width ?? 32}
        alt={alt}
      />
    );
  }

  return React.createElement(src, {
    width: width ?? 32,
    height: height ?? 32,
    className: `${size && iconSizeClasses[size]} ${className || ''}`,
  });
};
