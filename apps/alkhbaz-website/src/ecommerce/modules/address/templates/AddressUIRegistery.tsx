import { Addresses } from './mini';
import { AddressFormModal, DeleteAddressModal } from './modal';

export type AddressComponentsRegistry = {
  modal: {
    addAddressModal: typeof AddressFormModal;
    editAddressModal: typeof AddressFormModal;
    deleteAddressModal: typeof DeleteAddressModal;
  };
  mini: {
    addresses: typeof Addresses;
  };
};

export const AddressUIRegistry: AddressComponentsRegistry = {
  modal: {
    addAddressModal: AddressFormModal,
    editAddressModal: AddressFormModal,
    deleteAddressModal: DeleteAddressModal,
  },
  mini: {
    addresses: Addresses,
  },
};
