import { GDTO } from '@tot/core';

import { useTranslations } from 'next-intl';
import { CartOptionOne } from './CartOptionOne';
import { useQueryParams } from '@tot/ui';
import { GetComponentProps } from '@/helpers';

type TCartTableDesktopProps = {
  items: GDTO.ILineItemTypeDTO[] | undefined;
  locale: string;
  tableHeaderItems?: { text: string; className: string }[];
  deliveryDate: string;
  session: any | null;
  wrapperClassName?: string;
  blocks?: {
    cartOption1Props?: GetComponentProps<typeof CartOptionOne>;
  };
};
export const CartTableDesktopView = ({
  items,
  locale,
  tableHeaderItems,
  deliveryDate,
  session,
  blocks,
}: TCartTableDesktopProps) => {
  const t = useTranslations('cart');
  const { createQueryFromObject } = useQueryParams();

  return (
    <div className={'hidden lg:flex flex-col border border-black/20 rounded-2xl'}>
      <div className='flex justify-between items-center px-6 py-4 border-b border-black/20 bg-light rounded-t-2xl'>
        {tableHeaderItems?.map((item, index) => (
          <p className={item.className} key={index}>
            {item.text}
          </p>
        ))}
      </div>

      <div className='flex flex-col'>
        {items?.map((item, index) => (
          <CartOptionOne
            item={item}
            key={index}
            locale={locale}
            t={t}
            deliveryDate={deliveryDate}
            isAuthenticated={session?.isAuthorized ?? false}
            onNonUser={() => {
              createQueryFromObject({ auth: 'login' });
            }}
            {...blocks?.cartOption1Props}
          />
        ))}
      </div>
    </div>
  );
};
