import React from 'react';
import { cva } from 'class-variance-authority';
import clsx from 'clsx';
interface ITextProps {
  className?: string;
  children?: React.ReactNode | string;
  tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
  size?: 'sm' | 'md' | 'lg' | 'xl';
  weight?: 'light' | 'normal' | 'medium' | 'semibold' | 'bold' | 'extrabold';
  color?: string;
  underline?: boolean;
}
export const Text = (props: ITextProps) => {
  const { children, className, tag: Tag, color, size, weight, underline } = props;
  const typographyStyles = cva('', {
    variants: {
      size: {
        sm: 'text-sm',
        md: 'text-md',
        lg: 'text-lg',
        xl: 'text-xl',
      },
      weight: {
        light: 'font-light',
        normal: 'font-normal',
        medium: 'font-medium',
        semibold: 'font-semibold',
        bold: 'font-bold',
        extrabold: 'font-extrabold',
      },

      underline: {
        true: 'underline',
        false: '',
      },
    },
    defaultVariants: {
      size: 'md',
      weight: 'normal',
      underline: false,
    },
  });

  return (
    <Tag className={clsx(typographyStyles({ size, weight, underline }), `text-${color}`, className)}>{children}</Tag>
  );
};
