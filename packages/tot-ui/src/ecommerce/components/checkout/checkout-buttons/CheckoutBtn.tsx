"use client";
import React, { useState } from "react";

import {
  handlePaymentConfig,
  handlePaymentMethodGetway,
  processedCheckout,
} from "./processedCheckout";
import { useLoader, useTranslate } from "../../../../hooks";
import { ICheckoutBtnProps } from "./types";
import { Button } from "../../../../common";
import { usePaymentPage } from "./hooks";

export const CheckoutBtn = ({
  cart,
  userId,
  createPaymentCallbackUrl,
  ...props
}: ICheckoutBtnProps) => {
  const { children, onLoading, onFinish, ...rest } = props;
  const [isLoading, setIsLoading] = useState(false);
  const t = useTranslate("checkout");
  const { showLoader } = useLoader();
  const paymentGateway = usePaymentPage();

  const handleCheckout = async () => {
    setIsLoading(true);
    showLoader();
    const { error, data, type } = await processedCheckout({ cart, userId });

    if (error && type)
      onFinish({
        error: t("genericError"),
        trace: {
          type: "validation",
          trace: error.trace,
        },
      });
    else if (error) {
      onFinish({
        error: t("genericError"),
        trace: {
          type: "server",
          trace: error,
        },
      });
    }
    let redirectUrl;
    if (createPaymentCallbackUrl)
      redirectUrl = await createPaymentCallbackUrl(data);

    if (data) {
      let activePaymentMethodCode = data.inPayments.at(0)!.gatewayCode!;

      /* PreBooking */
      if (
        data.inPayments.length > 1 &&
        data.inPayments.some(
          (payment: any) => payment.paymentMethod?.paymentMethodGroupType === 1,
        )
      ) {
        activePaymentMethodCode = data.inPayments.find(
          (payment: any) => payment.paymentMethod?.paymentMethodGroupType === 1,
        )!.gatewayCode!;
      }

      const { data: paymentMethodGetway, error: paymentError } =
        await handlePaymentMethodGetway({
          methodName: activePaymentMethodCode,
        });
      if (paymentError)
        onFinish({ error: t("genericError"), trace: paymentError });
      else if (paymentMethodGetway) {
        const { data: paymentConfig, error } = await handlePaymentConfig({
          orderId: data.id!,
          methodName: activePaymentMethodCode,
          redirectUrl,
        });

        if (error) {
          onFinish({ error: t("genericError"), trace: error });
        }

        if (paymentConfig)
          paymentGateway.pay(activePaymentMethodCode, paymentConfig);
      } else onFinish({ data });
    }
    setIsLoading(false);
  };

  return (
    <React.Fragment>
      {/* Render loading UI if isLoading is true */}
      {isLoading && onLoading && onLoading(isLoading)}

      {/* Show button only when not loading */}
      {!isLoading && (
        <Button aria-label="checkout" onClick={handleCheckout} {...rest}>
          {children}
        </Button>
      )}
    </React.Fragment>
  );
};
