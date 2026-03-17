import { Actions, GDTO } from '@tot/core';
import { useSonnerToast } from '@tot/ui';

type CustomValidator = (cart: GDTO.ICartDTO) => boolean | string | Promise<boolean | string>;

export const useCheckoutValidator = (
  cart: GDTO.ICartDTO,
  t: any,
  customValidators?: CustomValidator[],
) => {
  const { toast } = useSonnerToast();
  const validate = async () => {
    if (!cart.items || (cart.items?.length ?? 0) <= 0) {
      toast({ title: t('noItemsInCart'), variant: 'error' });
      return false;
    }
    if (!cart.total || (cart.total?.amount ?? 0) <= 0) {
      toast({ title: t('invalidCartTotal'), variant: 'error' });
      return false;
    }
    if (!cart.shipments?.length) {
      toast({ title: t('shipmentRequired'), variant: 'error' });
      return false;
    }
    if (cart.shipments && cart.shipments?.length > 1) {
      const { data: newCart } = (await Actions.graph.cart.clearDefaultCartShipments()) ?? {};
      toast({ title: t('multipleShipments'), variant: 'error' });
      return false;
    }
    if (!cart.payments?.length) {
      toast({ title: t('paymentRequired'), variant: 'error' });
      return false;
    }
    if (cart?.payments && cart?.payments?.length >= 2) {
      const { data: newCart } =
        (await Actions.graph.cart.clearPaymentsWithUserIdAndInventory({
          cartId: cart.id!,
        })) ?? {};
      toast({ title: t('multiplePayments'), variant: 'error' });
      return false;
    }
    const totalPaymentAmount = cart.payments?.reduce(
      (sum, payment) => sum + Number(payment.amount?.amount),
      0,
    );
    if (totalPaymentAmount && totalPaymentAmount >= (cart.total?.amount ?? 0) + 2) {
      const { data: newCart } =
        (await Actions.graph.cart.clearPaymentsWithUserIdAndInventory({
          cartId: cart.id!,
        })) ?? {};
      toast({ title: t('invalidPaymentAmount'), variant: 'error' });
      return false;
    }
    if (customValidators && customValidators?.length > 0) {
      for (const validator of customValidators) {
        const result = await validator(cart);

        if (result !== true) {
          toast({ title: result as string, variant: 'error' });
          return false;
        }
      }
    }
    return true;
  };

  return {
    validate,
  };
};
