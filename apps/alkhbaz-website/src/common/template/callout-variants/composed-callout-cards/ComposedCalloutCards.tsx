import { Suspense } from 'react';

import { ComposedCalloutCategory } from './ComposedCalloutCategory';
import { ComposedCalloutCardsContainerSkeleton } from '@/common';

interface ComposedCalloutCardsProps {
  locale: string;
}

export const ComposedCalloutCards = async ({ locale }: ComposedCalloutCardsProps) => {
  return (
    <Suspense fallback={<ComposedCalloutCardsContainerSkeleton />}>
      <ComposedCalloutCategory locale={locale} />
    </Suspense>
  );
};
