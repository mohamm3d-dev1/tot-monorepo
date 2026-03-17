import { SafeActionCallbacks } from '@/ecommerce/shared';
import { GDTO } from '@tot/core';
import { TCreateOrUpdateShipmentParams, TDPCart } from '../types/types';
import { FormikHelpers } from 'formik';

export type TUPdateCartAction = (
  params: TDPCart,
  callbacks?: SafeActionCallbacks<Partial<GDTO.ICartDTO>, unknown> | undefined,
) => Promise<void>;

interface IUpdateDate {
  updateDeliveryDateCartAction: TUPdateCartAction;
  data: GDTO.ICartDTO;
}
interface IProps extends IUpdateDate {
  dpDeliveryDateName: string;
  toast: any;
  t: any;
}

interface IUpdateDateAfterRemove extends IUpdateDate {
  changeDefaultCart: (cart: GDTO.ICartDTO) => void;
}

export const getTomorrowDate = () => {
  const tomorrowDate = new Date();
  tomorrowDate.setDate(tomorrowDate.getDate() + 2);
  tomorrowDate.setHours(0, 0, 0, 0);
  return tomorrowDate;
};
export const getTodayDate = () => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  return today;
};
export const getValidDeliveryDate = (deliveryDate: string) => {
  const tomorrowDate = getTomorrowDate();
  return tomorrowDate > new Date(deliveryDate) ? tomorrowDate : new Date(deliveryDate);
};

export const handlePreBooking = async ({
  updateDeliveryDateCartAction,
  data,
  dpDeliveryDateName,
  t,
  toast,
}: IProps) => {
  const deliveryDate = data?.dynamicProperties?.find(
    (item) => item.name === dpDeliveryDateName,
  )?.value;

  const isCartHasPreBookingItems = (data?.isValidInventoryQuantity?.error?.length ?? 0) > 0;

  if (!deliveryDate && dpDeliveryDateName && isCartHasPreBookingItems && data?.id) {
    await updateDeliveryDateCartAction(
      {
        value: getValidDeliveryDate(deliveryDate),
        cartId: data?.id,
      },
      {
        onSuccess(data) {
          toast({
            variant: 'warning',
            title: t('CART_CHANGED_TO_PRE_BOOKING'),
          });
        },
      },
    );
  }
};

export const changeDateAfterRemoveInStock = async ({
  data,
  updateDeliveryDateCartAction,
  changeDefaultCart,
}: IUpdateDateAfterRemove) => {
  const isCartHasPreBookingItems = (data?.isValidInventoryQuantity?.error?.length ?? 0) > 0;

  if (!isCartHasPreBookingItems && data?.id) {
    await updateDeliveryDateCartAction(
      {
        value: null,
        cartId: data?.id,
      },
      {
        onSuccess(result) {
          const dynamicProperties = result?.dynamicProperties ?? [];
          changeDefaultCart({
            ...data,
            dynamicProperties,
          });
        },
      },
    );
  }
};

interface ISharedProps {
  values: any;
}
interface IChangeShipment extends ISharedProps {
  createOrUpdateShipmentAction: (
    params: TCreateOrUpdateShipmentParams,
    callbacks?: SafeActionCallbacks<unknown, unknown> | undefined,
  ) => Promise<void>;
  callbacks?: SafeActionCallbacks<unknown, unknown> | undefined;
}
export const handleChangeShipment = async ({
  values,
  createOrUpdateShipmentAction,
  callbacks,
}: IChangeShipment) => {
  await createOrUpdateShipmentAction(values, callbacks);
};
