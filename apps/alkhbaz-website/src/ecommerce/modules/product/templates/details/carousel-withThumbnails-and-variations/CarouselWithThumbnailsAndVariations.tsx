'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import { useTranslations } from 'next-intl';

import { ProductSpecs } from '@/common';
import { GDTO } from '@tot/core';

import { ProductComponentProps, TProductParams } from '../../../lib';
import { ProductDetailsCartAction } from '../ProductDetailsCartAction';
import cartSuccess from '../../../../../../../public/data/cart-lottie.json';
import { CarouselThumbnailSkeleton } from '@/common/skeleton/product';
import {
  CarouselThumbnailsDetails,
  ProductDetailsPrice,
  ProductInventoryDetails,
  ProductVariantsDetails,
} from './blocks';
import { AnimationWrapperDetails } from './blocks/AnimationWrapperDetails';
import { GetComponentProps } from '@/helpers';

type CarouselWithThumbnailsAndVariationsProps = ProductComponentProps & {
  dataSource?: GDTO.IProductDTO;
  params: TProductParams;
  onRedirect?: () => void;
  deliveryDate: string;
  isSelfFetch?: boolean;
  blocks: {
    carouselThumbnailsDetailsProps?: GetComponentProps<typeof CarouselThumbnailsDetails>;
    animationWrapperDetailsProps?: GetComponentProps<typeof AnimationWrapperDetails>;
    productInventoryDetailsProps: GetComponentProps<typeof ProductInventoryDetails>;
    productVariantsDetailsProps?: GetComponentProps<typeof ProductVariantsDetails>;
    productDetailsPriceProps?: GetComponentProps<typeof ProductDetailsPrice>;
    productDetailsCartActionProps?: GetComponentProps<typeof ProductDetailsCartAction>;
    productSpecsProps?: GetComponentProps<typeof ProductSpecs>;
  };
};

export const CarouselWithThumbnailsAndVariations = ({
  getProductDetailsBySlug,
  isLoading,
  locale,
  isSelfFetch,
  params,
  dataSource,
  deliveryDate,
  blocks,
}: CarouselWithThumbnailsAndVariationsProps) => {
  const t = useTranslations('product');
  const [product, setProduct] = useState<GDTO.IProductDTO>();
  const [success, setSuccess] = useState(false);

  const getProductData = useCallback(async () => {
    await getProductDetailsBySlug(params, {
      onSuccess(data) {
        setProduct(data);
      },
    });
  }, [getProductDetailsBySlug, params]);

  useEffect(() => {
    if (isSelfFetch) {
      getProductData();
    }
  }, [getProductData, isSelfFetch]);

  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(() => {
    if (!success) return;

    timerRef.current = setTimeout(() => {
      setSuccess(false);
    }, 2000);

    return () => {
      if (timerRef.current) {
        clearTimeout(timerRef.current);
      }
    };
  }, [success]);

  if (isLoading) {
    return <CarouselThumbnailSkeleton />;
  }
  const itemData = dataSource ?? product;
  return (
    <div>
      <div className='grid grid-cols-12 gap-5 my-10'>
        <div className='col-span-12 md:col-span-5'>
          <div className='relative inline-block w-full'>
            <CarouselThumbnailsDetails
              locale={locale}
              t={t}
              itemData={itemData}
              overlay={
                <AnimationWrapperDetails
                  success={success}
                  cartSuccess={cartSuccess}
                  {...blocks?.animationWrapperDetailsProps}
                />
              }
              {...blocks?.carouselThumbnailsDetailsProps}
            />
          </div>
        </div>
        <div className='col-span-12 md:col-span-7 flex flex-col gap-5'>
          <ProductInventoryDetails
            {...blocks.productInventoryDetailsProps}
            itemData={itemData}
            t={t}
          />
          <ProductVariantsDetails
            t={t}
            itemData={itemData}
            {...blocks?.productVariantsDetailsProps}
          />
          <ProductDetailsPrice itemData={itemData} {...blocks?.productDetailsPriceProps} />
          <ProductDetailsCartAction
            setSuccess={setSuccess}
            product={itemData}
            deliveryDate={deliveryDate}
            {...blocks?.productDetailsCartActionProps}
          />
        </div>
      </div>
      <ProductSpecs product={itemData!} {...blocks?.productSpecsProps} />
    </div>
  );
};
