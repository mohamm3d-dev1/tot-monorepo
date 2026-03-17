'use client';
import React from 'react';
import { useTranslations } from 'next-intl';

import { Button, cn } from '@tot/ui';

export const SidebarStepNavigator = ({
  currentStep,
  stepsCount,
  ActionButton,
  className,
  isALlowNextStep,
  nextClassName,
  nextLabel,
  onClickNext,
}: {
  currentStep: number;
  stepsCount: number;
  className?: string;
  isALlowNextStep?: (step: number) => boolean;
  ActionButton?: React.ReactNode;
  nextClassName?: string;
  previousClassName?: string;
  nextLabel?: string;
  previousLabel?: string;
  onClickNext: () => void;
}) => {
  const t = useTranslations('stepNavigator');

  return (
    <div className={cn('flex', className)}>
      {(currentStep !== stepsCount || !ActionButton) && (
        <Button
          aria-label='next'
          variant='ghost'
          type='submit'
          form='address-form'
          className={cn(
            'text-black  disabled:bg-gray-500 disabled:text-white px-0 font-bold text-md',
            nextClassName,
          )}
          disabled={
            currentStep === stepsCount || (isALlowNextStep ? !isALlowNextStep(currentStep) : false)
          }
          onClick={() => {
            const addressForm = document.getElementById('address-form');

            if (!addressForm) {
              onClickNext();
            }
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
        >
          {nextLabel || t('next')}
        </Button>
      )}
      {currentStep === stepsCount &&
        ActionButton &&
        React.isValidElement(ActionButton) &&
        ActionButton}
    </div>
  );
};
