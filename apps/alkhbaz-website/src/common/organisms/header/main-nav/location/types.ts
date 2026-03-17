import { GDTO } from '@tot/core';

export interface Location {
  label: string;
  value: string;
  meta?: GDTO.IFulfillmentCenterDTO;
}

export interface LocationModalProps {
  locale?: string | undefined;
  selectedLocation?: Location;
  locations: Array<Location>;
  isLoading: boolean;
  cartId?: string;
  userId?: string;
  isSelectedInventory: boolean;
  onSubmit: (location: Location, setOpen?: (open: boolean) => void) => void;
  trigger?: {
    icon?: string;
    iconClassName?: string;
    label: string;
    wrapperClassName?: string;
    format?: (selectedLocation?: Location) => string;
  };
  header: {
    title: string;
    className?: string;
    wrapperClassName?: string;
    closeIcon: string;
  };
  content: {
    className?: string;
    wrapperClassName?: string;
    label: string;
  };
  submitButton: {
    label: string;
    className?: string;
  };
  locationsSelect: {
    defaultLabel: string;
  };
}

export interface SelectLocationProps {
  locations: Array<Location>;
  onSelectChange: (location: Location) => void;
  setOpen: (open: boolean) => void;
  locale?: string;
  selectedLocation?: Location;
  defaultLabel: string;
  isLoading: boolean;
}
