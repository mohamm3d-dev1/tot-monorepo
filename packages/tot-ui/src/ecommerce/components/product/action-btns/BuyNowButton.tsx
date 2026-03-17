"use client";

import { ReactNode, useState } from "react";

import { Actions, GDTO } from "@tot/core";

import { useAppStore } from "../../../hooks";

import { useRouter } from "../../../../i18n/navigation";
import { Button } from "../../../../common";
import { cn } from "../../../../utils";
import { useTranslations } from "next-intl";

type statusType = "success" | "error" | "loading" | undefined;

interface IBuyNowProps {
  product: GDTO.IProductDTO;
  className?: string;
  actionUrl?: string;
  count?: number;
  renderOnClient?: (status: statusType, trace: any) => ReactNode;
}

export const BuyNowButton = (props: IBuyNowProps) => {
  const {
    product,
    actionUrl = "/checkout",
    className,
    renderOnClient,
    count,
  } = props;
  const t = useTranslations("actions");
  const router = useRouter();

  const { changeDefaultCart, cart } = useAppStore((state) => ({
    changeDefaultCart: state.cart.changeDefaultCart,
    cart: state.cart.default,
  }));

  const [status, setStatus] = useState<
    { status: statusType; trace: any } | undefined
  >(undefined);

  const lineItemId = cart?.items?.find(
    (item) => item?.productId === product.id
  )?.id;

  const mode = lineItemId ? "change" : "add";

  const onSubmit = async () => {
    setStatus({ status: "loading", trace: undefined });
    if (!cart?.id || !(lineItemId || product.id)) {
      setStatus({
        status: "error",
        trace: "Cart not found",
      });
      return;
    }

    if (cart.items?.some((item) => item.product?.id === product.id)) {
      router.push(actionUrl);
    } else {
      const {
        data: response,
        serverError,
        validationErrors,
      } = mode === "change" && lineItemId
        ? ((await Actions.graph.cart.changeProductQuantityInCart({
            lineItemId: lineItemId,
            cartId: cart.id,
            quantity: count || 1,
            type: "withLineItems",
          })) ?? {})
        : ((await Actions.graph.cart.addProductToCart({
            productId: product.id,
            cartId: cart.id,
            quantity: count || product?.minQuantity || 1,
            type: "withLineItems",
          })) ?? {});

      if (response?.data) {
        changeDefaultCart && changeDefaultCart(response.data);
        setStatus({
          status: "success",
          trace: response.data,
        });
        router.push(actionUrl);
      } else {
        setStatus({
          status: "error",
          trace: validationErrors ?? serverError ?? response?.error,
        });
      }
    }
  };

  return renderOnClient ? (
    <button
      disabled={status?.status === "loading"}
      aria-label="buy now"
      className={className}
      onClick={onSubmit}
    >
      {renderOnClient(status?.status, status?.trace)}
    </button>
  ) : (
    <Button
      disabled={status?.status === "loading"}
      onClick={onSubmit}
      className={cn("cursor-pointer", className)}
      aria-label="buy now"
    >
      {t("buyNow")}
    </Button>
  );
};
