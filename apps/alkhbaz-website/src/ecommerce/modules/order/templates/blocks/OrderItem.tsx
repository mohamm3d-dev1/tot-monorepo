'use client';

import { GDTO } from '@tot/core';
import React, { memo } from 'react';
import { InfoList } from '@/common';
import { GetComponentProps } from '@/helpers';
import { CancelOrderModal } from './CancelOrderModal';

export type OrderItemProps = {
  order: GDTO.ICustomerOrderDTO;
  status?: {
    getStatusBgColor?: (status: string) => string;
    className?: string;
    value: any;
  };
  wrapperClassName?: string;
  header: {
    infoList: GetComponentProps<typeof InfoList>;
    wrapperClassName?: string;
  };
  footer: React.ReactNode;
  blocks: {
    cancelOrderModalProps: Omit<GetComponentProps<typeof CancelOrderModal>, 'order'> & {
      wrapperClassName?: string;
    };
  };
};

const OrderItemComp = ({
  order,
  status,
  header,
  wrapperClassName,
  footer,
  blocks,
}: OrderItemProps) => {
  function defaultStatusBgColor(status: string) {
    if (!status) return '';
    const normalized = status.toLowerCase();
    if (normalized === 'new') return 'bg-primary/10 text-primary';
    if (normalized === 'processing') return 'bg-[#FFDD55]';
    if (normalized === 'completed') return 'bg-success text-white';
    if (normalized === 'rejected' || normalized === 'cancelled') return 'bg-danger text-white';
  }

  return (
    <div
      className={`bg-light border border-gray/25 rounded-lg flex-col p-6 flex gap-4 ${wrapperClassName}`}
    >
      <div
        className={`flex flex-col lg:flex-row lg:justify-between items-start border-b border-gray/25 pb-4 gap-4 ${header.wrapperClassName}`}
      >
        <InfoList {...header.infoList} />
        <div className='flex flex-col items-center gap-2'>
          {status && (
            <div
              className={`${
                status.getStatusBgColor
                  ? status.getStatusBgColor(order.status ?? 'New')
                  : defaultStatusBgColor(order.status ?? 'New')
              } text-black font-medium flex items-center justify-center py-2 px-4 rounded-full text-[1rem] md:text-[1.125rem] ${status.className}`}
            >
              {status.value}
            </div>
          )}
          <div className={blocks.cancelOrderModalProps.wrapperClassName}>
            <CancelOrderModal order={order} {...blocks.cancelOrderModalProps} />
          </div>
        </div>
      </div>
      {footer}
    </div>
  );
};

export const OrderItem = memo(OrderItemComp);
