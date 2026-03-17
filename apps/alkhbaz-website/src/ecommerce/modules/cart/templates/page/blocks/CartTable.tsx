import { GDTO } from '@tot/core';

import { CartTableDesktopView } from './CartTableDesktopView';
import { CartTableMobView } from './CartTableMobView';
import { useTranslations } from 'next-intl';
import { GetComponentProps } from '@/helpers';

type TCartTable = {
  items: GDTO.ILineItemTypeDTO[] | undefined;
  locale: string;
  deliveryDate: string;
  session: any | null;
  blocks?: {
    cartDesktopViewProps?: Omit<GetComponentProps<typeof CartTableDesktopView>, 'items'>;
    cartMobViewProps?: Omit<GetComponentProps<typeof CartTableMobView>, 'items'>;
  };
};

export const CartTable = ({ items, locale, deliveryDate, blocks, session }: TCartTable) => {
  const t = useTranslations('cart');
  const tableHeaderItems = [
    {
      text: t('product'),
      className: 'font-bold text-primary leading-[150%] text-lg',
    },
    {
      text: t('price'),
      className: 'font-bold text-primary leading-[150%] text-lg',
    },
    {
      text: t('totalPrice'),
      className: 'font-bold text-primary leading-[150%] text-lg',
    },
  ];

  return (
    <div className='col-span-8'>
      {/* desktop view */}
      <CartTableDesktopView
        items={items}
        locale={locale}
        tableHeaderItems={tableHeaderItems}
        deliveryDate={deliveryDate}
        session={session}
        {...blocks?.cartDesktopViewProps}
      />
      {/* mob view */}
      <CartTableMobView
        items={items}
        locale={locale}
        session={session}
        deliveryDate={deliveryDate}
        {...blocks?.cartMobViewProps}
      />
    </div>
  );
};
