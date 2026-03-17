import React from 'react';
import { cn } from '../../../../utils';

const CheckoutCard = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLDivElement>>(
  ({ className, ...props }, ref) => (
    <div ref={ref} className={cn('p-4 bg-white my-4 rounded-2xl', className)} {...props} />
  ),
);
CheckoutCard.displayName = 'CheckoutCard';

const CheckoutTitle = React.forwardRef<HTMLDivElement, React.HTMLAttributes<HTMLHeadingElement>>(
  ({ className, ...props }, ref) => {
    return <h6 {...props} ref={ref} className={cn('font-medium text-lg', className)} />;
  },
);
CheckoutTitle.displayName = 'CheckoutTitle';
export { CheckoutCard, CheckoutTitle };
