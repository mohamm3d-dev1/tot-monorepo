'use client';
import * as React from 'react';

import { useImage } from '../../hooks';
import { cn } from '../../utils';

export interface SvgProps extends React.ButtonHTMLAttributes<HTMLOrSVGElement> {
  svg: string;
  color?: string;
  width?: number;
  height?: number;
  className?: string;
  removeStroke?: boolean;
}

/**
 * Renders an SVG element with customizable properties.
 *
 * @param {SvgProps} props - The properties for the SVG component.
 * @param {string} props.svg - The SVG source URL.
 * @param {string} [props.color] - The color to apply to the SVG.
 * @param {number} [props.width] - The width of the SVG.
 * @param {number} [props.height] - The height of the SVG.
 * @param {string} [props.className] - Additional class names for styling.
 * @param {boolean} [props.removeStroke] - Whether to remove the stroke from the SVG.
 * @returns {JSX.Element} A span element containing the rendered SVG.
 */

const Svg = ({ className, svg, removeStroke, color, width, height, ...props }: SvgProps) => {
  const { metadata } = useImage(svg as string);
  // eslint-disable-next-line react-hooks/rules-of-hooks
  const { Svg } = useSvg({
    src: svg,
    removeStroke,
    color,
  });
  return (
    <span
      className={cn('flex [&_svg]:h-full [&_svg]:w-full', className)}
      style={{
        height: height || metadata?.height,
        width: width || metadata?.width,
      }}
      dangerouslySetInnerHTML={{ __html: Svg as string }}
      {...props}
    />
  );
};

Svg.displayName = 'Svg';

export { Svg };
const useSvg = ({ src, removeStroke, color }: { src: string; removeStroke?: boolean; color?: string }) => {
  const [Svg, setSvg] = React.useState<string | null>(null);
  React.useEffect(() => {
    if (!src.endsWith('.svg')) return;

    fetch(src)
      .then(res => res.text())
      .then(data => {
        const parser = new DOMParser();
        const doc = parser.parseFromString(data, 'image/svg+xml');
        const svgElement = doc.querySelector('svg');

        if (color) svgElement?.setAttribute('stroke', color || 'currentColor');
        if (removeStroke) svgElement?.setAttribute('stroke', 'currentColor');

        if (svgElement) {
          let detectedColor: string | null = null;
          let hasStroke = false;

          svgElement.querySelectorAll('path').forEach(el => {
            if (!detectedColor) {
              if (el.hasAttribute('stroke') && el.getAttribute('stroke') !== 'none') {
                detectedColor = el.getAttribute('stroke');
                hasStroke = true;
              }
            }
            if (removeStroke) {
              if (hasStroke) {
                el.removeAttribute('stroke');
              }
            }
          });

          setSvg(svgElement.outerHTML);
        }
      })
      .catch(() => setSvg(null));
  }, [src, removeStroke]);

  return { Svg };
};
