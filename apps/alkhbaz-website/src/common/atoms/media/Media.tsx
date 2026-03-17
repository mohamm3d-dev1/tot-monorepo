'use client';
import React, { useRef, useState } from 'react';
import { MediaComponentProps } from './types';
import { cn, Image } from '@tot/ui';

export const Media = ({
  sources,
  type,
  alt,
  className,
  config,
  fallback,
  onError,
  onLoad,
}: MediaComponentProps) => {
  const [hasError, setHasError] = useState(false);
  const mediaRef = useRef<HTMLVideoElement | HTMLAudioElement | HTMLImageElement>(null);
  const [isPlaying, setIsPlaying] = useState(config?.autoplay || false);
  const {
    autoplay = false,
    controls = true,
    loop = false,
    muted = false,
    aspectRatio = '16/9',
    loading = 'lazy',
    objectFit = 'cover',
    allowPause = true,
  } = config ?? {};

  const aspectRatioClasses = {
    '16/9': 'aspect-video',
    '4/3': 'aspect-4/3',
    '1/1': 'aspect-square',
    auto: '',
  };

  const objectFitClasses = {
    contain: 'object-contain',
    cover: 'object-cover',
    fill: 'object-fill',
    none: 'object-none',
    'scale-down': 'object-scale-down',
  };

  const handlePlay = () => {
    if (mediaRef.current && 'play' in mediaRef.current) {
      mediaRef.current.play();
      setIsPlaying(true);
    }
  };

  const handlePause = () => {
    if (mediaRef.current && 'pause' in mediaRef.current) {
      mediaRef.current.pause();
      setIsPlaying(false);
    }
  };

  const renderMedia = () => {
    if (hasError && fallback) {
      return fallback;
    }

    if (hasError) {
      return <></>;
    }
    switch (type) {
      case 'video':
        return (
          <>
            <video
              ref={mediaRef as React.RefObject<HTMLVideoElement>}
              className={cn('w-full h-full ', objectFitClasses[objectFit])}
              autoPlay={autoplay}
              controls={false}
              loop={loop}
              muted={muted}
              onClick={() => {
                isPlaying && allowPause && handlePause();
              }}
              playsInline
            >
              {sources.map((source, index) => (
                <source key={index} src={source.src} type={source.type} />
              ))}
              Your browser does not support the video tag.
            </video>
            {!isPlaying && (
              <div
                className='absolute h-full w-full flex items-center top-0 left-0 justify-center cursor-pointer'
                onClick={() => handlePlay()}
              >
                <Image src='/images/about/pause.webp' alt='pause' />
              </div>
            )}
          </>
        );

      default:
        return <></>;
    }
  };

  return (
    <div
      className={cn(
        'relative overflow-hidden bg-muted rounded-lg',
        aspectRatioClasses[aspectRatio],
        className,
      )}
    >
      {renderMedia()}
    </div>
  );
};
