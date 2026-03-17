'use client';

import { useCallback, useState } from 'react';
import { DateRange } from 'react-day-picker';
import { useLoader } from '@tot/ui';
import { ChangeDate, IChangeDateProps } from '@/common/molecules/ChangeDate';

import { CartComponentProps, TDPCart } from '../../../lib/types/types';
import { getTodayDate, getTomorrowDate } from '../../../lib/hooks/helpers';
import { SafeActionCallbacks } from '@/ecommerce/shared';
import { GDTO } from '@tot/core';
import moment from 'moment';
import { GetComponentProps } from '@/helpers';

type TCalendarCartDPProps = CartComponentProps &
  IChangeDateProps & {
    params: Partial<TDPCart>;
    cartId: string;
    deliveryDateValue: any;
    isCartHasPrebookingItems: boolean;
    callbacks?: SafeActionCallbacks<Partial<GDTO.ICartDTO>, unknown> | undefined;
    blocks?: {
      cartTriggerProps?: GetComponentProps<typeof ChangeDate>;
    };
  };

export const CalendarDeliveryDate = ({
  updateDeliveryDateCartAction,
  isCartHasPrebookingItems,
  params,
  cartId,
  deliveryDateValue,
  text,
  icon,
  callbacks,
  popoverCalender,
  wrapperClassName,
  blocks,
}: TCalendarCartDPProps) => {
  const { showLoader, hideLoader } = useLoader();

  const minDate = isCartHasPrebookingItems ? getTomorrowDate() : getTodayDate();

  const [selectedDate, setSelectedDate] = useState<Date>(() => {
    if (deliveryDateValue) {
      const cartDate = moment(deliveryDateValue.replace('Z', '')).toDate();

      return cartDate;
    }
    return minDate;
  });

  const handleChangeDPCart = useCallback(
    async (date: Date) => {
      if (!cartId || !date) {
        return;
      }
      showLoader();
      await updateDeliveryDateCartAction(
        {
          ...params,
          value: date,
          cartId,
        },
        {
          ...callbacks,
        },
      );
      hideLoader();
    },
    [updateDeliveryDateCartAction, cartId, params, hideLoader, showLoader, callbacks],
  );

  const handleSelect = useCallback(
    (selected: Date | Date[] | DateRange | undefined) => {
      if (!selected) return;

      let dateToUse: Date | undefined;

      if (selected instanceof Date) {
        dateToUse = selected;
      } else if (Array.isArray(selected)) {
        dateToUse = selected[0];
      } else if ('from' in selected) {
        dateToUse = selected.from;
      }

      if (dateToUse) {
        setSelectedDate(dateToUse);
        handleChangeDPCart(dateToUse);
      }
    },
    [handleChangeDPCart],
  );
  const popoverCalenderProps = {
    ...popoverCalender,
    calendar: {
      ...popoverCalender.calendar,
      onSelect: handleSelect,
      selected: selectedDate,
      disabled: {
        before: minDate,
      },
    },
  } as IChangeDateProps['popoverCalender'];

  return (
    <ChangeDate
      text={text}
      popoverCalender={popoverCalenderProps}
      icon={icon}
      wrapperClassName={wrapperClassName}
      {...blocks?.cartTriggerProps}
    />
  );
};
