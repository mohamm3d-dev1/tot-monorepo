'use client';
import React, { useState, useLayoutEffect } from 'react';

import { Dropdown } from '@/common/molecules';
import { Button, Image } from '@tot/ui';

import { SelectLocation } from './SelectLocation';
import { LocationModalProps } from './types';
import { SquarePen } from 'lucide-react';

export const LocationModal = ({
  locations,
  onSubmit,
  selectedLocation: location,
  locale,
  header,
  trigger,
  content,
  userId,
  isLoading,
  cartId,
  isSelectedInventory,
  submitButton,
  locationsSelect,
}: LocationModalProps) => {
  const [open, setOpen] = React.useState(false);
  const [selectedLocation, setSelectedLocation] = useState<
    { label: string; value: string } | undefined
  >(location);
  useLayoutEffect(() => {
    if (isSelectedInventory) return;

    if (!location?.value && !isSelectedInventory) {
      setOpen(true);
    }
  }, [location?.value, isSelectedInventory]);

  const handleOpenChange = (newOpen: boolean) => {
    if (!location?.value && !newOpen) {
      return;
    }
    setOpen(newOpen);
  };

  const handleSubmit = (location: { label: string; value: string }) => {
    onSubmit(location, setOpen);
    setOpen(false);
  };

  return (
    <>
      {open && <div className='fixed inset-0 bg-black/50 z-[1000000000px]'></div>}
      <Dropdown
        dropdownTrigger={
          <Button aria-label='select location' variant='ghost' asChild>
            <div
              className={`${trigger?.wrapperClassName ?? 'h-12 lg:h-[82px] px-2! lg:px-4 w-fit bg-[#2114521A] rounded-lg text-xs lg:text-base flex items-center gap-1 lg:gap-2 lg:rounded-2xl hover:bg-[#2114524D] transition-all cursor-pointer'}`}
            >
              {trigger ? (
                <>
                  {trigger.icon && (
                    <Image
                      width={22}
                      height={30}
                      src={trigger.icon}
                      alt={location?.label}
                      imgClassName={`${trigger.iconClassName ?? 'size-6 lg:size-[34px]'}`}
                    />
                  )}
                  <div className='flex flex-col gap-2'>
                    <p className='font-medium text-[#5C4F90]'>{trigger.label}</p>
                    {location && (
                      <p className='font-bold'>{trigger.format?.(location) ?? location?.label}</p>
                    )}
                  </div>
                </>
              ) : (
                <p className='font-bold'>{location?.label}</p>
              )}
            </div>
          </Button>
        }
        menuProps={{
          dir: locale === 'ar' ? 'rtl' : 'ltr',
          modal: true,
          open,
          onOpenChange: handleOpenChange,
        }}
        dropdownContent={{
          content: (
            <>
              {header && (
                <div
                  className={`${header.wrapperClassName ?? 'pb-4 flex justify-between items-center border-b border-[#00000033]'}`}
                >
                  <p className={`${header.className ?? 'font-bold text-lg'}`}>{header.title}</p>

                  {location?.value && (
                    <Image
                      src={header.closeIcon}
                      alt='close'
                      onClick={() => setOpen(false)}
                      className='cursor-pointer'
                      width={20}
                      height={20}
                    />
                  )}
                </div>
              )}

              <p className={`${content?.className ?? 'text-[#05001A99] pt-4 pb-2'}`}>
                {content?.label}
              </p>
              <SelectLocation
                defaultLabel={locationsSelect.defaultLabel}
                selectedLocation={selectedLocation}
                onSelectChange={(value) => setSelectedLocation(value)}
                locations={locations}
                locale={locale}
                setOpen={setOpen}
                isLoading={isLoading}
                key={`${selectedLocation}`}
              />
              <Button
                className={`${submitButton.className ?? 'bg-primary h-10 flex hover:bg-[#4d4375] px-6 transition-all font-bold text-base rounded-lg text-white'}`}
                aria-label={submitButton.label}
                disabled={!selectedLocation?.value && !userId && !cartId}
                onClick={() => selectedLocation?.value && handleSubmit(selectedLocation)}
              >
                {isLoading ? (
                  <SquarePen className='w-6 h-6 bg-white animate-spin' />
                ) : (
                  submitButton.label
                )}
              </Button>
            </>
          ),
          align: 'center',
          className: 'border-[#2114521A]  flex flex-col p-6 w-80',
        }}
      />
    </>
  );
};
