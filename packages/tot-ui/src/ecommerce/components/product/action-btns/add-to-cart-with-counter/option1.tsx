'use client';

import React, { useEffect, useState } from 'react';
import { Plus } from 'lucide-react';

import { Actions, GDTO } from '@tot/core';

import { useTranslate, useToast, useLoader } from '../../../../../hooks';
import { useAppStore } from '../../../../hooks';
import { Button } from '../../../../../common';
import { Counter } from './../Counter';
import { cn } from '../../../../../utils';

interface IAddToCartProps {
  className?: string;
  counterclassName?: string;
  product: GDTO.IProductDTO;
  btnAddLabel?: React.ReactNode;
  btnComponent?: React.ReactNode;
  maxQuantityErrorMessage?: string;
  itemAddedMessage?: string;
  genericErrorMessage?: string;
  cartNotExistsMessage?: string;
  exceedQuantityMessage?: string;
  showAddToCart?: boolean;
  dpDeliveryDateName?: string;
}

export const Option1 = (props: IAddToCartProps) => {
  const {
    className,
    counterclassName,
    product,
    btnAddLabel,
    btnComponent,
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
  const { defaultCart, changeDefaultCart } = useAppStore(state => ({
    changeDefaultCart: state.cart.changeDefaultCart,
    defaultCart: state.cart.default,
  }));

  const [cardSettings, setCardSettings] = useState() as any;

  const { toast } = useToast();

  useEffect(() => {
    setCardSettings({
      lineItemId: defaultCart?.items?.find(item => item?.productId === product.id),
      mode: defaultCart?.items?.find(item => item?.productId === product.id) ? 'change' : 'add',
      cart: defaultCart,
    });
  }, [defaultCart]);
  let debounceTimer: NodeJS.Timeout | null = null;
  const deliveryDate = dpDeliveryDateName
    ? cardSettings?.cart?.dynamicProperties?.find((item: any) => item.name === dpDeliveryDateName)?.value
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
      if (cardSettings?.cart?.id && cardSettings?.lineItemId) {
        const {
          data: response,
          serverError,
          validationErrors,
        } = (await Actions.graph.cart.changeProductQuantityInCart({
          lineItemId: cardSettings?.lineItemId?.id,
          cartId: cardSettings?.cart.id,
          quantity: count ?? cardSettings?.lineItemId?.quantity ?? (product?.minQuantity || 1),
          type: 'withLineItems',
        })) ?? {};

        if (response?.data) {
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
          changeDefaultCart && changeDefaultCart(response.data);
          setCardSettings((prev: any) => ({
            ...prev,
            cart: response.data,
          }));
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
    if (cardSettings?.mode === 'change') {
      debouncedHandleChange(count);
      return;
    }
    showLoader();
    if (cardSettings?.cart?.id && product.id) {
      const {
        data: response,
        serverError,
        validationErrors,
      } = (await Actions.graph.cart.addProductToCart({
        productId: product.id,
        cartId: cardSettings?.cart.id,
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
        setCardSettings((prev: any) => ({
          ...prev,
          cart: response.data,
        }));
        toast({
          variant: 'success',
          title: itemAddedMessage ? itemAddedMessage : t('ADD_TO_CART_SUCCESS_MSG', { name: product.name }),
        });
      } else {
        toast({ variant: 'error', title: genericErrorMessage ? genericErrorMessage : t('GENERIC_ERR_MSG') });
      }
    } else if (!cardSettings?.cart?.id)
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
      {!isAdding ? (
        <Button
          title="add to cart"
          aria-label="add to cart"
          onClick={() => {
            setIsAdding(true);
            if (!cardSettings?.lineItemId) handleAddToCart();
          }}
          className={cn(
            `w-full bg-primary h-10 cursor-pointer focus:!bg-primary active:!bg-primary hover:bg-primary/80 !text-white flex items-center justify-center`,
            className,
          )}
        >
          {btnComponent ?? (
            <>
              <Plus />
              <span> {btnAddLabel ?? t('addToCart')}</span>
            </>
          )}
        </Button>
      ) : (
        <Counter
          key={`${cardSettings?.cart?.items?.length ?? 0}-${cardSettings?.cart?.subTotal ?? 0}`}
          className={counterclassName}
          defaultValue={cardSettings?.lineItemId?.quantity ?? 1}
          min={product.minQuantity || 1}
          onChange={count => {
            handleAddToCart(count);
          }}
        />
      )}
    </React.Fragment>
  );
};
