'use client';
import { FulFillmentLinksSkeleton } from '@/common';
import {
  FooterNavSection,
  FooterNavSectionProps,
} from '@/common/organisms/footer/FooterNavSection';
import {
  FulFillmentComponentProps,
  TGetFulfillmentCenters,
} from '@/ecommerce/modules/fullfillment/lib';
import { GDTO } from '@tot/core';
import { useCallback, useEffect, useMemo, useState } from 'react';

export type TFulFillmentLinks = FulFillmentComponentProps &
  Omit<FooterNavSectionProps, 'section'> & {
    params: TGetFulfillmentCenters;
    dataSource?: GDTO.IFulfillmentCenterConnectionDTO;
    title: string;
    isSelfFetch?: boolean;
  };

export const FulFillmentLinks = ({
  getAllFulFillmentCenters,
  title,
  isLoading,
  isLastSection,
  dataSource,
  params,
  isSelfFetch,
  ...rest
}: TFulFillmentLinks) => {
  const [locations, setLocations] = useState<GDTO.IFulfillmentCenterConnectionDTO>();
  const getLocationsData = useCallback(async () => {
    await getAllFulFillmentCenters(params, {
      onSuccess(data) {
        setLocations(data);
      },
    });
  }, [getAllFulFillmentCenters, params]);

  useEffect(() => {
    if (isSelfFetch) {
      getLocationsData();
    }
  }, [getLocationsData, isSelfFetch]);
  const section = useMemo(() => {
    const itemsData = dataSource?.items ?? locations?.items;

    return {
      title: 'Fulfillment Centers',
      links:
        itemsData?.map((item) => ({
          label: `${item?.description} - ${item?.shortDescription} `,
          url: `https://www.google.com/maps?q=${item?.geoLocation}`,
        })) ?? [],
    };
  }, [dataSource, locations]);

  if (isLoading) {
    return <FulFillmentLinksSkeleton />;
  }
  return (
    <FooterNavSection section={section} isLastSection={isLastSection} title={title} {...rest} />
  );
};
