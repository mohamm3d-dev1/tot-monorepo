import { Actions, GDTO } from '@tot/core';
import { useSonnerToast, useTranslate } from '../../../../hooks';
import { useAppStore } from '../../../hooks';
export const useAddToCartLogic = () => {
  const t = useTranslate('cart');
  const { toast } = useSonnerToast();
  const { cart, changeDefaultCart } = useAppStore(state => ({
    changeDefaultCart: state.cart.changeDefaultCart,
    cart: state.cart.default,
  }));

  const handleAddToCart = async (product: GDTO.IProductDTO, count?: number) => {
    if (count === 0) {
      toast({
        variant: 'error',
        title: t('ADD_TO_CART_ZERO_QUANTITY_MSG'),
      });
      return false;
    }

    if (cart?.id && product.availabilityData?.availableQuantity) {
      const {
        data: response,
        serverError,
        validationErrors,
      } = (await Actions.graph.cart.addProductToCart({
        productId: product.id,
        cartId: cart.id,
        quantity: count || 1,
      })) ?? {};

      if (response?.data) {
        changeDefaultCart && changeDefaultCart(response.data);
        toast({ title: t('ADD_TO_CART_SUCCESS_MSG', { name: product.name }) });
        return true;
      } else {
        toast({
          variant: 'error',
          title: t('genericErrMsg'),
        });
        return false;
      }
    } else if (!cart?.id) {
      toast({
        variant: 'error',
        title: t('ADD_TO_CART_CART_NOT_EXIST_MSG'),
      });
      return false;
    } else if (count && count > product.availabilityData?.availableQuantity) {
      toast({
        variant: 'error',
        title: t('ADD_TO_CART_EXCEED_QUANTITY_MSG'),
      });
      return false;
    }
    return false;
  };

  return {
    handleAddToCart,
    cart,
    t,
  };
};
