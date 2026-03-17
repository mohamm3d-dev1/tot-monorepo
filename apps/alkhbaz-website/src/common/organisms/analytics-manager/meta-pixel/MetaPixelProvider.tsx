'use client';

import React from 'react';
import Script from 'next/script';
import { MetaPixelUtils } from './utils';
import { Image } from '@tot/ui';

const MetaSetup = ({ children }: { children: React.ReactNode }) => {
  return (
    <>
      <Script id='fb-pixel' strategy='afterInteractive'>
        {`
        !function(f,b,e,v,n,t,s)
        {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
        n.callMethod.apply(n,arguments):n.queue.push(arguments)};
        if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
        n.queue=[];t=b.createElement(e);t.async=!0;
        t.src=v;s=b.getElementsByTagName(e)[0];
        s.parentNode.insertBefore(t,s)}(window, document,'script',
        'https://connect.facebook.net/en_US/fbevents.js');
        fbq('init', '${MetaPixelUtils.META_PIXEL_ID}');
        fbq('track', 'PageView');
      `}
      </Script>
      {children}
      <noscript>
        <Image
          height={1}
          width={1}
          className='hidden'
          alt='facebook pixel no script image'
          src={`https://www.facebook.com/tr?id=${MetaPixelUtils.META_PIXEL_ID}&ev=PageView&noscript=1`}
        />
      </noscript>
    </>
  );
};

export const MetaPixelProvider = ({ children }: { children: React.ReactNode }) => {
  if (!MetaPixelUtils.META_PIXEL_ID) return <>{children}</>;
  return <MetaSetup>{children}</MetaSetup>;
};
