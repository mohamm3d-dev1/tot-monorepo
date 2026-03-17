'use client';
import { GDTO } from '@tot/core';
import { useLoader } from '@tot/ui';
import { useSession } from 'next-auth/react';
import { useLocale, useTranslations } from 'next-intl';
import { memo } from 'react';

import { useCart } from '@/ecommerce/modules/cart/lib/hooks';
import { FulFillmentManager } from '@/ecommerce/modules/fullfillment';
import { useRouter } from '@navigation';

const LocationContainerComponent = ({
  fulFillmentCenters,
  isSelectedInventory,
}: {
  fulFillmentCenters?: GDTO.IFulfillmentCenterConnectionDTO;
  isSelectedInventory: boolean;
}) => {
  const { data: session } = useSession();
  const router = useRouter();
  const t = useTranslations('locationModal');
  const { update } = useSession();
  const locale = useLocale();
  const { showLoader } = useLoader();

  const { refreshDefaultCartWithUserIdAndInventoryData, cart } = useCart();

  return (
    <FulFillmentManager
      key={'FulFillmentManager'}
      template={{
        option: 'mini',
        variant: {
          option: 'dropdown',
          props: {
            session: session,
            selectedLocation: {
              label: session?.selectedInventory?.name ?? '',
              value: session?.selectedInventory?.id ?? '',
              meta: session?.selectedInventory,
            },
            isSelectedInventory,
            locationsSelect: {
              defaultLabel: t('selectLocation'),
            },
            cartId: cart?.id,
            content: {
              label: t('location'),
            },
            trigger: {
              label: t('selectLocation'),
              icon: '/images/navbar/icons/location.svg',
              format: (selectedLocation) => `${selectedLocation?.label}`,
            },
            header: {
              title: t('selectLocation'),
              closeIcon: '/images/navbar/icons/cancel.svg',
            },
            submitButton: {
              label: t('confirm'),
            },
            params: {
              take: 1000,
            },
            dataSource: fulFillmentCenters,
            isSelfFetch: false,
            onSubmit: async (location) => {
              showLoader();
              if (!session?.user?.id && !cart?.id && !location?.value) {
                return;
              }

              await update({
                ...session,
                selectedInventory: { ...location.meta },
              });

              await refreshDefaultCartWithUserIdAndInventoryData({
                cartId: cart?.id || '',
                userId: session?.user?.id || '',
                inInventory: location?.value,
                type: 'withLineItems',
              });
              router.refresh();
            },
          },
        },
      }}
      locale={locale}
    />
  );
};

export const LocationContainer = memo(LocationContainerComponent);
