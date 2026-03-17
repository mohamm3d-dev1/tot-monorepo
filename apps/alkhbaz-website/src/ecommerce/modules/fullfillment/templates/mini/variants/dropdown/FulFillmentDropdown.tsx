'use client';
import { useCallback, useEffect, useMemo, useState } from 'react';
import { GDTO } from '@tot/core';

import { LocationModal } from '../../../../../../../common/organisms/header/main-nav/location/LocationModal';
import { LocationModalProps } from '../../../../../../../common/organisms/header/main-nav/location/types';
import { FulFillmentComponentProps, TGetFulfillmentCenters } from '../../../../lib';

type IFulFillmentProps = FulFillmentComponentProps &
  Omit<LocationModalProps, 'locations' | 'locale'> & {
    params: TGetFulfillmentCenters;
    isSelectedInventory: boolean;
    dataSource?: GDTO.IFulfillmentCenterConnectionDTO;
    session: any | null;
    cartId?: string;
    isSelfFetch?: boolean;
  };
export const FulFillmentDropdown = ({
  getAllFulFillmentCenters,
  content,
  header,
  locationsSelect,
  submitButton,
  params,
  trigger,
  dataSource,
  cartId,
  isSelectedInventory,
  isSelfFetch,
  isLoading,
  locale,
  selectedLocation,
  session,
  onSubmit,
  ...rest
}: IFulFillmentProps) => {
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
  }, [isSelfFetch, getLocationsData]);

  const itemsData = dataSource?.items ?? locations?.items;

  const items = useMemo(() => {
    return itemsData?.map((item) => ({
      label: item?.name ?? '',
      value: item?.id ?? '',
      meta: item,
    }));
  }, [itemsData]);

  return (
    <LocationModal
      locationsSelect={locationsSelect}
      content={content}
      trigger={trigger}
      header={header}
      submitButton={submitButton}
      cartId={cartId}
      userId={session?.user?.id}
      locations={items ?? []}
      isSelectedInventory={isSelectedInventory}
      onSubmit={onSubmit}
      selectedLocation={selectedLocation}
      isLoading={isLoading}
      locale={locale}
      {...rest}
    />
  );
};
