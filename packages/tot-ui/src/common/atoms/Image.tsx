'use client';

import React, { useState } from 'react';
import { StaticImport } from 'next/dist/shared/lib/get-img-props';
import NextImage from 'next/image';
import { cn } from '../../utils';
import { useImage } from '../../hooks';
interface ImageProps {
  src: string | StaticImport;
  alt?: string;
  className?: string;
  imgClassName?: string;
  fallbackSrc?: string;
  priority?: boolean;
  fill?: boolean;
  width?: number;
  height?: number;
  sizes?: string;
  role?: string;
  onClick?: () => void;
}
export const Image = (props: ImageProps) => {
  const { src, alt, className, imgClassName, fallbackSrc, priority, width, height, sizes, role, onClick } = props;
  const [imgSrc, setImgSrc] = useState(src);
  const { metadata, error } = useImage(imgSrc as string);

  return (
    <div className={`relative  ${className}`} onClick={onClick}>
      <NextImage
        className={cn('!static', imgClassName)}
        sizes={sizes}
        src={imgSrc}
        role={role}
        alt={alt || ''}
        priority={priority}
        width={width || metadata?.width}
        height={height || metadata?.height}
        fill={!metadata?.height && !metadata?.width && !height && !width ? true : false}
        // style={!fill ? { position: 'static' } : undefined}
        onError={() => {
          setImgSrc(fallbackSrc ?? '/images/product-noImg.jpg');
        }}
      />
    </div>
  );
};
