'use client';

import React from 'react';

import { GoogleTagManager } from './GoogleTagManager';
import { MetaPixelProvider } from './meta-pixel';

export const AnalyticsManager = ({ children }: { children: React.ReactNode }) => {
  return (
    <React.Fragment>
      <MetaPixelProvider>
        {children}
        <GoogleTagManager />
      </MetaPixelProvider>
    </React.Fragment>
  );
};

/* 
view product details ==> fbq('track', 'ViewContent'); with item info
add to cart ===> fbq('track', 'AddToCart'); with item info
add to wishlist ===> fbq('track', 'AddToWishlist'); with item info
add to checkout page ==> fbq('track', 'InitiateCheckout'); on first page onload
checkout page first step ===> fbq('track', 'AddPaymentInfo'); only once in first case if form empty and started to entering his data
purchase ==> fbq('track', 'Purchase', { value: 0.00, currency: 'GBP' }); on order creation only

// Specifications for Meta pixel standard events
https://www.facebook.com/business/help/402791146561655?id=1205376682832142

// Server Event Parameters
https://developers.facebook.com/docs/marketing-api/conversions-api/parameters/server-event#event-id

// About Conversions API
https://business.facebook.com/business/help/2041148702652965

*/
