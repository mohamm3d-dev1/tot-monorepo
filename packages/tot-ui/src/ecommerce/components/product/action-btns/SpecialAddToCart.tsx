'use client';

import React, { useState } from 'react';

import { Actions, GDTO } from '@tot/core';

import { useTranslate, useToast, useLoader } from '../../../../hooks';
import { useAppStore } from '../../../hooks';
import { Button } from '../../../../common';
import { cn } from '../../../../utils';

interface IAddToCartProps {
  className?: string;
  children?: React.ReactNode;
  counterclassName?: string;
  product: GDTO.IProductDTO;
  btnAddLabel?: React.ReactNode;
  maxQuantityErrorMessage?: string;
  itemAddedMessage?: string;
  genericErrorMessage?: string;
  cartNotExistsMessage?: string;
  exceedQuantityMessage?: string;
  showAddToCart?: boolean;
  dpDeliveryDateName?: string;
}

export const SpecialAddToCart = (props: IAddToCartProps) => {
  const {
    className,
    children,
    product,
    btnAddLabel,
    maxQuantityErrorMessage,
    itemAddedMessage,
    genericErrorMessage,
    cartNotExistsMessage,
    exceedQuantityMessage,
    dpDeliveryDateName,
  } = props;
  const t = useTranslate('cart');
  const [isAdding, setIsAdding] = useState<boolean>(false);
  const { showLoader, hideLoader } = useLoader();
  const { cart, changeDefaultCart } = useAppStore(state => ({
    changeDefaultCart: state.cart.changeDefaultCart,
    cart: state.cart.default,
  }));

  const { toast } = useToast();

  let debounceTimer: NodeJS.Timeout | null = null;
  const lineItemId = cart?.items?.find(item => item?.productId === product.id);
  const mode = lineItemId ? 'change' : 'add';

  const deliveryDate = dpDeliveryDateName
    ? cart?.dynamicProperties?.find(item => item.name === dpDeliveryDateName)?.value
    : undefined;

  /**
   * Gets tomorrow date.
   * @returns {Date} Tomorrow date.
   */
  const getTomorrowDate = () => {
    let tomorrowDate = new Date();
    tomorrowDate.setDate(tomorrowDate.getDate() + 1);
    return tomorrowDate;
  };

  /**
   * Gets valid delivery date.
   * If cart has pre-booking items, and the delivery date is less than tomorrow, returns tomorrow.
   * Otherwise, returns the delivery date if it exists, or the current date.
   * @returns {Date} Valid delivery date.
   */
  const getValidDeliveryDate = () => {
    let tomorrowDate = getTomorrowDate();
    return tomorrowDate > new Date(deliveryDate) ? tomorrowDate : new Date(deliveryDate);
  };

  const changeDeliveryDate = async (id: string) => {
    const {
      data: response,
      serverError,
      validationErrors,
    } = (await Actions.graph.cart.updateCartDeliveryDate({
      value: getValidDeliveryDate(),
      cartId: id,
    })) ?? {};
    if (response?.data) return response.data;
  };

  const debouncedHandleChange = async (count?: number) => {
    if (debounceTimer) clearTimeout(debounceTimer);

    debounceTimer = setTimeout(async () => {
      showLoader();
      if (cart?.id && lineItemId) {
        const {
          data: response,
          serverError,
          validationErrors,
        } = (await Actions.graph.cart.changeProductQuantityInCart({
          lineItemId: lineItemId?.id,
          cartId: cart.id,
          quantity: count ?? lineItemId?.quantity ?? (product?.minQuantity || 1),
          type: 'withLineItems',
        })) ?? {};

        if (response?.data) {
          changeDefaultCart && changeDefaultCart(response.data);
          const isCartHasPreBookingItems = (response?.data?.isValidInventoryQuantity?.error?.length ?? 0) > 0;
          if (!deliveryDate && dpDeliveryDateName && isCartHasPreBookingItems) {
            const dpResponse = await changeDeliveryDate(response?.data.id!);
            if (dpResponse) {
              toast({
                variant: 'warning',
                title: t('CART_CHANGED_TO_PRE_BOOKING'),
              });
            }
          }
          toast({
            variant: 'success',
            title: t('CHANGE_COUNT_CART_SUCCESS_MSG', { name: product.name }),
          });
        } else {
          toast({ variant: 'error', title: genericErrorMessage ? genericErrorMessage : t('GENERIC_ERR_MSG') });
        }
      }
      hideLoader();
    }, 500);
  };

  const handleAddToCart = async (count?: number) => {
    if (mode === 'change') {
      debouncedHandleChange(count);
      return;
    }
    showLoader();
    if (cart?.id && product.id) {
      const {
        data: response,
        serverError,
        validationErrors,
      } = (await Actions.graph.cart.addProductToCart({
        productId: product.id,
        cartId: cart.id,
        quantity: count || product?.minQuantity || 1,
        type: 'withLineItems',
      })) ?? {};

      if (response?.data) {
        changeDefaultCart && changeDefaultCart(response.data);
        const isCartHasPreBookingItems = (response?.data?.isValidInventoryQuantity?.error?.length ?? 0) > 0;
        if (!deliveryDate && dpDeliveryDateName && isCartHasPreBookingItems) {
          const dpResponse = await changeDeliveryDate(response.data?.id!);
          if (dpResponse) {
            toast({
              variant: 'warning',
              title: t('CART_CHANGED_TO_PRE_BOOKING'),
            });
          }
        }
        toast({
          variant: 'success',
          title: itemAddedMessage ? itemAddedMessage : t('ADD_TO_CART_SUCCESS_MSG', { name: product.name }),
        });
      } else {
        toast({ variant: 'error', title: genericErrorMessage ? genericErrorMessage : t('GENERIC_ERR_MSG') });
      }
    } else if (!cart?.id)
      toast({
        variant: 'warning',
        title: cartNotExistsMessage ? cartNotExistsMessage : t('ADD_TO_CART_CART_NOT_EXIST_MSG'),
      });
    else if (product.minQuantity || 1 > product.inventoryAvailableQuantity)
      toast({
        variant: 'warning',
        title: exceedQuantityMessage ? exceedQuantityMessage : t('ADD_TO_CART_EXCEED_QUANTITY_MSG'),
      });

    hideLoader();
  };

  return (
    <React.Fragment>
      <Button
        title="add to cart"
        aria-label="add to cart"
        onClick={() => {
          setIsAdding(true);
          if (lineItemId) debouncedHandleChange();
          else handleAddToCart();
        }}
        className={cn(
          `w-full bg-primary h-10 cursor-pointer focus:!bg-primary active:!bg-primary hover:bg-primary/80 !text-white flex items-center justify-center`,
          className,
        )}
      >
        {children}
      </Button>
    </React.Fragment>
  );
};
