import { Contracts, Models, DTO } from '../../types';
import { ErrorService } from '..';
import { IRepositories } from '../../../g-domain';

const isAtLeastOneDayAfter = (date: Date): boolean => {
  const today = new Date();
  today.setHours(23, 59, 59, 999); // Set the current date to midnight (00:00)

  // Add 1 day to today's date
  const tomorrow = new Date(today);
  tomorrow.setHours(23, 59, 59, 999);
  tomorrow.setDate(today.getDate() + 1);

  const selectedDate = new Date(date);
  selectedDate.setHours(23, 59, 59, 999);

  // Compare the given date with tomorrow
  return selectedDate >= tomorrow;
};
const updatePreBookingProp = async (
  cart: DTO.ICartDTO,
  value: boolean,
  lang?: 'ar' | 'en',
  selectedInventory?: { id?: string; name?: string },
  context?: IRepositories.ICartRepository,
) => {
  const dynamicProperties = [{ name: 'isPreOrder', value: value }];
  const response = await context?.updateCartDynamicProperties(
    dynamicProperties,
    cart.id ?? '',
    cart.name,
    cart.type,
    selectedInventory?.id,
    cart.customerId,
  );
  if (response?.data) return { data: true };
  else {
    return {
      error: {
        code: 'CheckoutService.PreOrderCheckoutProcess.updatePreBookingProp',
        message: ErrorService.get(
          value
            ? 'CHECK_PRE_ORDER_PROC_ERR_UPDATE_PRE_BOOKING_PROP'
            : 'CHECK_PRE_ORDER_PROC_ERR_UPDATE_PRE_BOOKING_PROP_DISABLED',
          undefined,
          lang,
        ),
      },
    };
  }
};

export const PreOrderCheckoutProcess: Models.ICheckoutProcess = {
  isValid: async (
    cart: DTO.ICartDTO,
    lang?: 'ar' | 'en',
    selectedInventory?: { id?: string; name?: string },
    context?: IRepositories.ICartRepository,
  ): Promise<Contracts.Result<boolean>> => {
    try {
      const isCartHasPreBookingItems = (cart?.isValidInventoryQuantity?.error?.length ?? 0) > 0;
      const isPreBooking = cart?.dynamicProperties?.find(item => item.name === 'isPreOrder')?.value;
      const deliveryDate = cart?.dynamicProperties?.find(item => item.name === 'deliveryDate')?.value;

      if (isCartHasPreBookingItems) {
        if (!deliveryDate || isNaN(Date.parse(deliveryDate)))
          return {
            error: {
              code: 'CheckoutService.PreOrderCheckoutProcess.deliveryDate.existent',
              message: ErrorService.get('CHECK_PRE_ORDER_PROC_ERR_NOT_HAS_DELIVERY_DATE', undefined, lang),
            },
          } as Contracts.Result<boolean>;
        else if (!isAtLeastOneDayAfter(new Date(deliveryDate)))
          return {
            error: {
              code: 'CheckoutService.PreOrderCheckoutProcess.deliveryDate.isValid',
              message: ErrorService.get('CHECK_PRE_ORDER_PROC_ERR_INVALID_DELIVERY_DATE', undefined, lang),
            },
          } as Contracts.Result<boolean>;
        else if (!isPreBooking) return await updatePreBookingProp(cart, true, lang, selectedInventory, context)
        else { return { data: true } as Contracts.Result<boolean> };
      }
      else {
        if (deliveryDate && isAtLeastOneDayAfter(new Date(deliveryDate))) {
          if (!isPreBooking)
            return await updatePreBookingProp(cart, true, lang, selectedInventory, context)
          else { return { data: true } as Contracts.Result<boolean> };
        }
        else return await updatePreBookingProp(cart, false, lang, selectedInventory, context);
      }
    } catch (exc) {
      return {
        error: {
          code: 'CheckoutService.PreOrderCheckoutProcess.exception',
          message: ErrorService.get('CHECK_PRE_ORDER_PROC_ERR_DEFAULT', undefined, lang),
          exception: exc,
        },
      } as Contracts.Result<boolean>;
    }
  },
};
