'use client';
import { useCart } from '@/ecommerce/modules/cart/lib/hooks';
import { WishlistManager } from '@/ecommerce/modules/wishlist';
import { useRouter } from '@/i18n/navigation';
import { GDTO } from '@tot/core';
import { useLoader, useSonnerToast } from '@tot/ui';
import { useSession } from 'next-auth/react';
import { useTranslations } from 'next-intl';

export const WishlistWrapper = ({
  data,
  locale,
  deliveryDate,
}: {
  data?: GDTO.IWishlistTypeDTO;
  locale: string;
  deliveryDate: string;
}) => {
  const { data: session } = useSession();
  const { clearCartAction } = useCart();
  const { hideLoader, showLoader } = useLoader();
  const { toast } = useSonnerToast();
  const t = useTranslations('profile');
  const router = useRouter();

  return (
    <WishlistManager
      locale={locale}
      template={{
        option: 'page',
        variant: {
          option: 'wishlistPage',
          props: {
            data: data,
            deliveryDate,
            session,
            onClear: (id) => {
              showLoader();
              clearCartAction(
                { cartId: id },
                {
                  onSuccess() {
                    toast({
                      title: t('clearWishlistSuccess'),
                      variant: 'success',
                    });
                    router.refresh();
                  },
                  onServerError() {
                    toast({
                      title: t('clearWishlistError'),
                      variant: 'error',
                    });
                  },
                  onValidationError() {
                    toast({
                      title: t('clearWishlistError'),
                      variant: 'error',
                    });
                  },
                },
              );
              hideLoader();
            },
          },
        },
      }}
    />
  );
};
