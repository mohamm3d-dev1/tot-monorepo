import { useTranslations } from 'next-intl';
import { CartComponentProps } from '../../../lib/types/types';
import {
  CartBreadcrumb,
  CartCalendarDelivery,
  CartHeader,
  CartTable,
  CartTableDesktopView,
  EmptyCart,
  Summary,
} from '../blocks';
import { GetComponentProps } from '@/helpers';

type ICartPageProps = CartComponentProps & {
  deliveryDate: string;
  session: any | null;
  blocks?: {
    cartBreadCrumbProps?: GetComponentProps<typeof CartBreadcrumb>;
    emptyCart?: GetComponentProps<typeof EmptyCart>;
    cartHeaderProps?: GetComponentProps<typeof CartHeader>;
    cartTableDesktopProps?: GetComponentProps<typeof CartTableDesktopView>;
    cartTableProps?: GetComponentProps<typeof CartTable>;
    cartCalendarProps?: GetComponentProps<typeof CartCalendarDelivery>;
    summaryProps?: GetComponentProps<typeof Summary>;
  };
};

export const CartPage = ({ cart, locale, deliveryDate, session, blocks }: ICartPageProps) => {
  const t = useTranslations('cart');
  return (
    <div>
      <CartBreadcrumb {...blocks?.cartBreadCrumbProps} />
      {!cart?.items || cart.items.length === 0 ? (
        <div className='mb-10'>
          <EmptyCart {...blocks?.emptyCart} />
        </div>
      ) : (
        <>
          <CartHeader
            header={{
              text: t('cart'),
            }}
            count={{
              number: cart.itemsCount ?? 0,
              text: t('item'),
            }}
            {...blocks?.cartHeaderProps}
          />
          <div className='flex flex-col lg:grid lg:grid-cols-12 md:mt-5 gap-4'>
            <CartTable
              session={session}
              items={cart?.items}
              locale={locale}
              deliveryDate={deliveryDate}
              {...blocks?.cartTableProps}
            />
            <div className='flex flex-col gap-2.5 w-full col-span-4'>
              <CartCalendarDelivery
                locale={locale}
                t={t}
                cart={cart}
                deliveryDate={deliveryDate}
                {...blocks?.cartCalendarProps}
              />

              <Summary cart={cart} locale={locale} {...blocks?.summaryProps} />
            </div>
          </div>
        </>
      )}
    </div>
  );
};
