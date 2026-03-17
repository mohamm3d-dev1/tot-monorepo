'use client';

import { cn } from '@tot/ui';
import { Check } from 'lucide-react';
import { useTranslations } from 'next-intl';
import * as React from 'react';

interface CheckoutStepperProps extends React.HTMLAttributes<HTMLDivElement> {
  currentStep: number;
}

export const CheckoutStepper = React.forwardRef<HTMLDivElement, CheckoutStepperProps>(
  ({ className, currentStep, ...props }, ref) => {
    const t = useTranslations('checkout');
    const steps = [
      {
        step: 1,
        title: t('shipping'),
      },
      {
        step: 2,
        title: t('payment'),
      },
      {
        step: 3,
        title: t('preview'),
      },
    ];

    return (
      <div ref={ref} className={cn('flex items-center w-full', className)} {...props}>
        <div className='flex items-center justify-between w-full max-w-lg gap-2'>
          {steps.map((step, index) => {
            const isActive = step.step === currentStep;
            const isCompleted = step.step < currentStep;

            return (
              <React.Fragment key={step.step}>
                <div
                  className={cn(
                    'flex items-center justify-center w-5 h-5 rounded-full font-semibold text-sm transition-all duration-300 text-white',
                    isActive ? 'bg-secondary ' : isCompleted ? 'bg-success' : 'bg-primary/40',
                  )}
                >
                  {isCompleted ? <Check className='w-3 h-3' /> : step.step}
                </div>
                <div
                  className={cn(
                    isActive ? 'text-secondary' : isCompleted ? 'text-success' : 'text-primary/40',
                  )}
                >
                  <p>{step.title}</p>
                </div>
                {index < steps.length - 1 && (
                  <div
                    className={cn('flex-1 h-0.5 mx-2 transition-all duration-300', 'bg-primary/40')}
                  />
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  },
);

CheckoutStepper.displayName = 'CheckoutStepper';
