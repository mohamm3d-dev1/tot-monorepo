import { LucideIcon } from 'lucide-react';
import Image from 'next/image';
import { Svg } from '../atoms';
export interface IIconProviderProps {
  icon: string | LucideIcon;
  color?: string;
  width?: number;
  height?: number;
  className?: string;
  removeStroke?: boolean;
}

export const IconProvider = (props: IIconProviderProps) => {
  const { icon, color, removeStroke, className, width = 20, height = 20 } = props;

  if (typeof icon === 'string') {
    if (icon.endsWith('.svg')) {
      // eslint-disable-next-line react-hooks/rules-of-hooks
      return (
        <Svg svg={icon} color={color} width={width} height={height} removeStroke={removeStroke} className={className} />
      );
    }
    return (
      <Image
        src={icon}
        alt="icon"
        width={width}
        height={height}
        className={`object-contain ${className}`}
        style={{ width: width ?? width, height: height }}
      />
    );
  } else {
    const LucideIcon = icon;
    return <LucideIcon color={color} width={width} height={height} className={className} />;
  }
};
