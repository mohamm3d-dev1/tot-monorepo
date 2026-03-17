'use client';

import { GoogleTagManager as ThirdPartyGTM } from '@next/third-parties/google';

export const GoogleTagManager = () => {
  const GTM = process.env.NEXT_PUBLIC_GTM;
  return GTM ? <ThirdPartyGTM gtmId={GTM} /> : <></>;
};
