import { GDTO } from '@tot/core';
import { useTranslations } from 'next-intl';

import { CartOptionTwo } from './CartOptionTwo';
import { useQueryParams } from '@tot/ui';
import { GetComponentProps } from '@/helpers';

type TCartTableMobProps = {
  items: GDTO.ILineItemTypeDTO[] | undefined;
  locale: string;
  deliveryDate: string;
  session: any | null;
  blocks?: {
    cartOptionTwoProps?: GetComponentProps<typeof CartOptionTwo>;
  };
};
export const CartTableMobView = ({
  items,
  locale,
  deliveryDate,
  session,
  blocks,
}: TCartTableMobProps) => {
  const t = useTranslations('cart');
  const { createQueryFromObject } = useQueryParams();

  return (
    <div className='flex lg:hidden border flex-col border-black/20 rounded-2xl'>
      {items?.map((item, index) => (
        <CartOptionTwo
          item={item}
          key={index}
          locale={locale}
          t={t}
          deliveryDate={deliveryDate}
          isAuthenticated={session?.isAuthorized ?? false}
          onNonUser={() => {
            createQueryFromObject({ auth: 'login' });
          }}
          {...blocks?.cartOptionTwoProps}
        />
      ))}
    </div>
  );
};
