'use client';
import { cva, type VariantProps } from 'class-variance-authority';
import React, { forwardRef, InputHTMLAttributes } from 'react';
import clsx from 'clsx';

export const inputStyles = cva('basic-input w-full', {
  variants: {
    rounded: {
      true: 'rounded',
      false: 'rounded-0',
      '1': 'rounded-1',
      '2': 'rounded-2',
      '3': 'rounded-3',
      '4': 'rounded-4',
      '5': 'rounded-5',
    },
    borderColor: {
      false: 'border-0',
      none: 'border-none',
      primary: 'border border-primary',
      secondary: 'border border-secondary',
      tertiary: 'border border-tertiary',
      danger: 'border border-danger',
      success: 'border border-success',
      warning: 'border border-warning',
      black: 'border border-black',
      white: 'border border-white',
      gray: 'border border-[#E5E5E5]',
    },
    underline: {
      true: 'border-0 border-bottom rounded-0',
    },
  },
  defaultVariants: {
    rounded: true,
    borderColor: 'none',
  },
});

export interface IInputProps extends VariantProps<typeof inputStyles>, InputHTMLAttributes<HTMLInputElement> {}

const Input = forwardRef<HTMLInputElement, IInputProps>(
  ({ className, underline, rounded, borderColor, ...props }: IInputProps, ref) => {
    return (
      <input
        ref={ref}
        className={clsx(inputStyles({ rounded, underline, borderColor }), className, 'bg-white h-[40px] ps-4')}
        {...props}
      />
    );
  },
);

Input.displayName = 'Input';

export { Input };
