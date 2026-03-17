export type MediaType = 'video';

export interface MediaSource {
  src: string;
  type?: string;
  label?: string;
}

export interface MediaConfig {
  autoplay?: boolean;
  controls?: boolean;
  loop?: boolean;
  muted?: boolean;
  aspectRatio?: '16/9' | '4/3' | '1/1' | 'auto';
  objectFit?: 'contain' | 'cover' | 'fill' | 'none' | 'scale-down';
  loading?: 'eager' | 'lazy';
  allowPause?: boolean;
}

export interface MediaComponentProps {
  type: MediaType;
  sources: MediaSource[];
  alt?: string;
  className?: string;
  config?: MediaConfig;
  fallback?: React.ReactNode;
  onError?: () => void;
  onLoad?: () => void;
}
