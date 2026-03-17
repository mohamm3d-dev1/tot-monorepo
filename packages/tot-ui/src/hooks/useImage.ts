'use client';

import { useState, useEffect } from 'react';

/**
 * Image metadata including width, height, and source URL.
 * @typedef {Object} ImageMetadata
 * @property {number} width - The width of the image in pixels.
 * @property {number} height - The height of the image in pixels.
 * @property {string} src - The image source URL.
 */
interface ImageMetadata {
  width: number;
  height: number;
  src: string;
}

/**
 * Custom hook to fetch the metadata (width, height, src) of an image.
 * @param {string} src - The image source URL (can be local or external).
 * @returns {{ metadata: ImageMetadata | null, error: string | null }} - Image metadata and any error encountered.
 *
 * @example
 * const { metadata, error } = useImageMetadata("/images/sample.jpg");
 * if (metadata) {
 *   console.log(metadata.width, metadata.height);
 * }
 */
export const useImage = (src: string) => {
  const [metadata, setMetadata] = useState<ImageMetadata | null>(null);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    if (!src) return;

    const img = new Image();
    img.src = src;

    img.onload = () => {
      setMetadata({
        width: img.width,
        height: img.height,
        src,
      });
    };

    img.onerror = () => {
      setError(`Failed to load image (${img.src})`);
    };
  }, [src]);

  return { metadata, error };
};
