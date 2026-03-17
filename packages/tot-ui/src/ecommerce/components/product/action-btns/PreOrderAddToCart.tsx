'use client';
import Image from 'next/image';

import { Actions, GDTO } from '@tot/core';

import { useLoader, useToast, useTranslate } from '../../../../hooks';
import { useAppStore } from '../../../../ecommerce/hooks';
import { Button } from '../../../../common';
import { cn } from '../../../../utils';

interface IPreOrderProps {
  className?: string;
  product: GDTO.IProductDTO;
  btnAddLabel?: React.ReactNode;
  itemAddedMessage?: string;
  genericErrorMessage?: string;
  cartNotExistsMessage?: string;
  exceedQuantityMessage?: string;
  dpDeliveryDateName?: string;
}

export const PreOrderAddToCart = (props: IPreOrderProps) => {
  const {
    className,
    product,
    btnAddLabel,
    dpDeliveryDateName,
    itemAddedMessage,
    genericErrorMessage,
    cartNotExistsMessage,
    exceedQuantityMessage,
  } = props;
  const t = useTranslate('cart');
  const { cart, changeDefaultCart } = useAppStore(state => ({
    changeDefaultCart: state.cart.changeDefaultCart,
    cart: state.cart.default,
  }));

  const { toast } = useToast();
  const { showLoader, hideLoader } = useLoader();
  const lineItemId = cart?.items?.find(item => item?.productId === product.id);
  const mode = lineItemId ? 'change' : 'add';
  const deliveryDate = dpDeliveryDateName
    ? cart?.dynamicProperties?.find(item => item.name === dpDeliveryDateName)?.value
    : undefined;
  let debounceTimer: NodeJS.Timeout | null = null;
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

  const handleAddToCart = async () => {
    if (mode === 'change') {
      debouncedHandleChange(1);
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
        quantity: product?.minQuantity || 1,
      })) ?? {};

      if (response?.data) {
        if (!deliveryDate) {
          const {
            data: cartResponse,
            serverError,
            validationErrors,
          } = (await Actions.graph.cart.updateCartDeliveryDate({
            value: getValidDeliveryDate(),
            cartId: response.data?.id!,
          })) ?? {};
          if (cartResponse?.data) {
            toast({
              variant: 'warning',
              title: t('CART_CHANGED_TO_PRE_BOOKING'),
            });
          }
        }
        changeDefaultCart && changeDefaultCart(response.data);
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
    <div className={cn('grid grid-cols-2 gap-2', className)}>
      <Button
        title="Pre Order"
        aria-label="Pre Order"
        onClick={() => handleAddToCart()}
        className={cn(
          `col-span-2 md:col-span-1 bg-primary h-10 rounded-[8px] cursor-pointer focus:!bg-primary active:!bg-primary hover:bg-primary/80 !text-white flex items-center justify-center`,
        )}
      >
        {btnAddLabel ? (
          btnAddLabel
        ) : (
          <>
            <Image src={'/images/common/chef-preorder.svg'} alt="pre-order" width={24} height={24} />
            <span className="text-wrap"> {t('preOrder')}</span>
          </>
        )}
      </Button>
      <div className="col-span-2 md:col-span-1 h-10 bg-white rounded-[8px]">
        <div className="flex items-center h-full justify-center gap-2">
          <Image src={'/images/common/sold-out.svg'} alt="sold-out" width={24} height={24} />
          <span className="text-gray-400  leading-5"> {t('soldOut')}</span>
        </div>
      </div>
    </div>
  );
};
