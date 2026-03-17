import { GDTO } from '@tot/core';

export interface AppAccountState {
  appAccount: {
    user?: GDTO.IUserDTO;
    defaultWishlistId?: string;
    selectedInventory?: GDTO.IFulfillmentCenterDTO;
    setUser: (user: GDTO.IUserDTO) => void;
    setDefaultWishlistId: (id: string) => void;
    setSelectedInventory: (inventory: GDTO.IFulfillmentCenterDTO) => void;
  };
}

export const initialValues: AppAccountState = {
  appAccount: {
    user: undefined,
    defaultWishlistId: undefined,
    selectedInventory: undefined,
    setUser: (user: GDTO.IUserDTO) => {},
    setDefaultWishlistId: (id: string) => {},
    setSelectedInventory: (inventory: GDTO.IFulfillmentCenterDTO) => {},
  },
};
