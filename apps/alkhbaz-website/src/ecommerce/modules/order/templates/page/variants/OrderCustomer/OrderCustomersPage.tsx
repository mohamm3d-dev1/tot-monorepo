'use client';
import { OrderComponentProps } from '../../../../lib';
import { GDTO } from '@tot/core';
import { useTranslations } from 'next-intl';
import { Button, DisplayDateText } from '@tot/ui';
import { OrderItem } from '../../../blocks/OrderItem';
import { EmptyOrders } from '../../../blocks/EmptyOrders';
import { GetComponentProps } from '@/helpers';
import { OrderItemProduct } from './blocks';

type TOrderCustomersPage = OrderComponentProps &
  Partial<GetComponentProps<typeof OrderItem>> & {
    dataSource?: GDTO.ICustomerOrderDTO[];
    linkTag?: any;
  };
export const OrderCustomersPage = ({
  dataSource,
  locale,
  linkTag,
  updateOrderStatus,
  ...rest
}: TOrderCustomersPage) => {
  const t = useTranslations('profile');
  const LinkTag = linkTag || 'a';
  const orderInfoItems = (order: GDTO.ICustomerOrderDTO) => [
    {
      label: {
        text: t('orderNumber'),
        className: 'text-black text-[18px] font-bold',
      },
      value: {
        text: `#${order.number}`,
        className: 'text-gray text-[18px] font-medium',
      },
      wrapperClassName: 'flex items-center gap-1 text-nowrap',
    },
    {
      label: {
        text: t('orderDate'),
        className: 'text-black text-[18px] font-bold',
      },
      value: {
        text: <DisplayDateText date={order.createdDate} />,
        className: 'text-gray text-[18px] font-medium',
      },
      wrapperClassName: 'flex items-center gap-1 text-nowrap',
    },
    {
      label: {
        text: t('totalPayment'),
        className: 'text-black text-[18px] font-bold',
      },
      value: {
        text: `${order.total?.amount} ${t('currency')}`,
        className: 'text-gray text-[18px] font-medium',
      },
      wrapperClassName: 'flex items-center gap-1 text-nowrap',
    },
    {
      label: {
        text: t('addressHeader'),
        className: 'text-black text-[18px] font-bold',
      },
      value: {
        text: order?.shipments?.at(0)?.deliveryAddress?.addressType === 1 ? t('work') : t('home'),
        className: 'text-gray text-[18px] font-medium',
      },
      wrapperClassName: 'flex items-center gap-1 text-nowrap',
    },
  ];

  return dataSource && dataSource.length > 0 ? (
    <div className='grid grid-cols-1 gap-4'>
      {dataSource?.map((order) => (
        <OrderItem
          header={{
            infoList: {
              items: orderInfoItems(order),
              containerClassName: 'grid grid-cols-1 md:grid-cols-2 gap-x-12 gap-y-4',
            },
          }}
          blocks={{
            cancelOrderModalProps: {
              wrapperClassName: `${order.status === 'New' ? '' : 'hidden'}`,
              async onDeleteOrder(order) {
                await updateOrderStatus({
                  orderId: order.id,
                  status: 'Cancelled',
                });
              },
            },
          }}
          key={order.id}
          order={order}
          status={{
            value: order.status,
          }}
          footer={
            <div className='flex flex-col lg:flex-row justify-between flex-wrap md:flex-nowrap gap-4 lg:gap-0'>
              <div className='flex flex-col gap-4 w-full'>
                {order.items.map((product, index) => (
                  <OrderItemProduct item={product} key={index} />
                ))}
              </div>
              <Button
                asChild
                className='border-primary/20 py-2 px-7 bg-white text-primary border h-10 shadow-none text-center font-bold text-[1rem] hover:bg-primary-300 hover:text-primary rounded-lg text-nowrap'
                aria-label={t('showDetails')}
              >
                <LinkTag href={`/invoice/${order.number}`} prefetch={true}>
                  {t('showDetails')}
                </LinkTag>
              </Button>
            </div>
          }
          {...rest}
        />
      ))}
    </div>
  ) : (
    <EmptyOrders />
  );
};
