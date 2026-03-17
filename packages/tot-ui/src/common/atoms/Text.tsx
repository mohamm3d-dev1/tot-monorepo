import { cva, VariantProps } from 'class-variance-authority';
import clsx from 'clsx';
import React from 'react';

const typographyStyles = cva('', {
  variants: {
    variant: {
      primary: 'text-primary',
      secondary: 'text-secondary',
      success: 'text-success',
      danger: 'text-danger',
      warning: 'text-warning',
    },
    size: {
      sm: 'text-sm',
      md: 'text-md',
      lg: 'text-lg',
      xl: 'text-xl',
      xxl: 'text-2xl',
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

interface ITextProps extends React.HTMLAttributes<HTMLHeadingElement>, VariantProps<typeof typographyStyles> {
  tag: 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'h6' | 'p' | 'span';
  fontFamily?: string;
}

export const Text = (props: ITextProps) => {
  const { children, className, tag: Tag, variant, size, weight, underline, fontFamily } = props;
  return <Tag className={clsx(typographyStyles({ size, weight, underline, variant }), className)} style={{ fontFamily: fontFamily }}>{children}</Tag>;
};
