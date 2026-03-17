import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '../../utils';

const badgeVariants = cva('inline-flex items-center rounded-sm p-1 text-xs font-medium h-full', {
  variants: {
    variant: {
      success: 'bg-success-100 text-success-200',
      danger: 'bg-danger-100 text-danger-200',
      info: 'bg-info-100 text-info-200',
      warning: 'bg-warning-100 text-warning-200',
    },
  },
  defaultVariants: {
    variant: 'success',
  },
});

export interface BadgeProps extends React.HTMLAttributes<HTMLDivElement>, VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, ...props }: BadgeProps) {
  return <div className={cn(badgeVariants({ variant }), className)} {...props} />;
}

export { Badge, badgeVariants };
