import { Actions, GDTO } from '@tot/core';
import moment from 'moment';
import { useSession } from 'next-auth/react';
import zones from '../../../../../public/data/egypt.json';

export const useAlkhbazValidations = (cart: GDTO.ICartDTO, t: any, deliveryDate?: string) => {
  const today = moment();
  const { data: session } = useSession();
  const cartDeliveryDate = moment(
    moment(
      cart?.dynamicProperties?.find((item) => item.name === deliveryDate)?.value ?? new Date(),
    ).format('ddd MMM DD YYYY HH:mm:ss [GMT]ZZ (z)'),
  );

  const regions = Object(zones)['alkhbaz'] ?? zones['tot'];
  const _selectedInventory = regions.filter(
    (i: any) => i.ffcId === session?.selectedInventory?.outerId,
  );

  const selectedRegion: Array<{
    id: string;
    ar: string;
    en: string;
    districts?: Array<{ id: string; ar: string; en: string }>;
  }> =
    _selectedInventory?.filter((i: any) =>
      [i.ar, i.en].includes(cart?.shipments?.at(0)?.deliveryAddress?.regionName),
    ) ?? [];

  const filteredSelectedRegion = selectedRegion.filter(Boolean);

  const cartShipment = cart.shipments?.at(0);
  const deliveryCityId = cartShipment?.deliveryAddress?.city;
  const deliveryPostalCode = cartShipment?.deliveryAddress?.postalCode;
  const isCartHasPreBookingItems =
    (cart?.isValidInventoryQuantity?.error?.length ?? 0) > 0 ||
    cartDeliveryDate.isAfter(today, 'day');
  const additionalValidators = [
    // ---------------------- Region validation ----------------------
    (cart: GDTO.ICartDTO) => {
      if (
        !filteredSelectedRegion.length ||
        !filteredSelectedRegion.some((r) =>
          r.districts?.some((city) => city.id === deliveryCityId || city.id === deliveryPostalCode),
        )
      ) {
        return t('invalidDeliveryAddress');
      }
      return true;
    },

    // ---------------------- Pre-booking delivery date rules ----------------------
    (cart: GDTO.ICartDTO) => {
      if (isCartHasPreBookingItems) {
        if (!cartDeliveryDate) {
          return t('invalidDeliveryDate');
        }
        if (cartDeliveryDate && !cartDeliveryDate.isAfter(today, 'day')) {
          return t('invalidDeliveryDateMin');
        }
      }
      return true;
    },

    // ---------------------- Pre-booking payments: 50% rule ----------------------
    async (cart: GDTO.ICartDTO) => {
      if (isCartHasPreBookingItems && cart.payments && cart.payments.length > 1) {
        const cartAmount = Number((cart.total!.amount * 0.5).toFixed(2));
        const amountMismatch = cart.payments.some((item) => item.amount?.amount !== cartAmount);

        if (amountMismatch) {
          await Actions.graph.cart.clearPaymentsWithUserIdAndInventory({ cartId: cart.id! });
          return t('invalidPaymentAmount');
        }
      }
      return true;
    },

    // ---------------------- Pre-booking payments: cannot use same gateway twice ----------------------
    async (cart: GDTO.ICartDTO) => {
      if (
        isCartHasPreBookingItems &&
        cart.payments?.at(0)?.paymentGatewayCode === cart.payments?.at(1)?.paymentGatewayCode
      ) {
        await Actions.graph.cart.clearPaymentsWithUserIdAndInventory({ cartId: cart.id! });
        return t('invalidPaymentMethod');
      }
      return true;
    },

    // ---------------------- Pre-booking payments: must include QNB method ----------------------
    async (cart: GDTO.ICartDTO) => {
      if (
        isCartHasPreBookingItems &&
        cart.payments &&
        cart.payments.length >= 1 &&
        !cart.payments.some((item) => item.paymentGatewayCode === 'QnbMethod')
      ) {
        await Actions.graph.cart.clearPaymentsWithUserIdAndInventory({ cartId: cart.id! });
        return t('invalidPaymentAmount');
      }
      return true;
    },
  ];
  return {
    additionalValidators,
  };
};
