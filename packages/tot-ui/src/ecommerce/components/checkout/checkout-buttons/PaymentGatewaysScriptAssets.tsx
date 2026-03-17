import { env } from '@tot/core';
import Script from 'next/script';
import React from 'react';

const PaymentGatewaysScriptAssets = () => {
  return (
    <React.Fragment>
      {env.QNB_PAYMENT_GATEWAY_ASSET_SCRIPTS_URL && (
        <Script
          strategy="afterInteractive"
          src={env.QNB_PAYMENT_GATEWAY_ASSET_SCRIPTS_URL}
          data-error="errorCallback"
          data-cancel="cancelCallback"
          async
        />
      )}
    </React.Fragment>
  );
};
export default PaymentGatewaysScriptAssets;
