'use client';
import { OrderManager } from '@/ecommerce/modules/order';
import { Link } from '@/i18n/navigation';
import { GDTO } from '@tot/core';
export const OrdersWrapper = ({
  data,
  locale,
}: {
  data?: GDTO.ICustomerOrderConnectionDTO;
  locale: string;
}) => {
  return (
    <OrderManager
      locale={locale}
      template={{
        option: 'page',
        variant: {
          option: 'orderCustomerPage',
          props: {
            dataSource: data?.items ?? [],
            linkTag: Link,
          },
        },
      }}
    />
  );
};
