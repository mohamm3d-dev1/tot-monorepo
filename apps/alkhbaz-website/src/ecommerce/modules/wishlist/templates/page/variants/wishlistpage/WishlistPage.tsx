import { WishlistComponentProps } from '../../../../lib';
import { GDTO } from '@tot/core';
import { useTranslations } from 'next-intl';
import { Button, useQueryParams } from '@tot/ui';
import { ProductManager } from '@/ecommerce/modules/product';
import { GetComponentProps } from '@/helpers';
import { EmptyWishlist } from './EmptyWishlist';
import { Link, useRouter } from '@/i18n/navigation';
import { TProductCardOption1 } from '@/ecommerce/modules/product/templates/card';

type TWishListPage = WishlistComponentProps & {
  data?: GDTO.IWishlistTypeDTO;
  deliveryDate: string;
  session: any;
  onClear: (wishlistId: string) => void;
  blocks?: {
    clearButton?: Omit<GetComponentProps<typeof Button>, 'onClick'>;
    productManagerProps?: Partial<TProductCardOption1>;
  };
  wrapperClassName?: string;
};

export const WishlistPage = ({
  data,
  deliveryDate,
  locale,
  session,
  onClear,
  blocks,
  wrapperClassName,
  wishListId,
}: TWishListPage) => {
  const t = useTranslations('profile');
  const { createQueryFromObject } = useQueryParams();

  const router = useRouter();
  return data?.itemsCount && data?.itemsCount > 0 ? (
    <div className={`flex flex-col gap-5 ${wrapperClassName}`}>
      <div className='flex text-sm lg:text-base gap-1 border-b border-gray/25 items-center text-gray pb-3'>
        (<p>{data?.itemsCount} </p> <p>{t('itemsInWishlist')}</p>)
        <Button
          variant='ghost'
          className='underline text-danger'
          aria-label='remove all'
          onClick={() => onClear(data.id!)}
          {...blocks?.clearButton}
        >
          {t('removeAll')}
        </Button>
      </div>
      <div className='grid grid-cols-2 gap-4 lg:grid-cols-4'>
        {data?.items?.map((item) => (
          <div className='relative' key={item?.id}>
            <ProductManager
              locale={locale}
              template={{
                option: 'card',
                variant: {
                  option: 'option1',
                  props: {
                    item: item.product!,
                    deliveryDate,
                    link: {
                      linkTag: Link,
                      href: (product) => `/product/${product.slug}`,
                    },
                    t,
                    onBuyNow() {
                      router.push('/checkout');
                    },
                    isAuthenticated: session?.isAuthorized ? true : false,
                    onNonUser: () => {
                      createQueryFromObject({
                        auth: 'login',
                      });
                    },
                    ...blocks?.productManagerProps,
                  },
                },
              }}
            />
          </div>
        ))}
      </div>
    </div>
  ) : (
    <EmptyWishlist />
  );
};
