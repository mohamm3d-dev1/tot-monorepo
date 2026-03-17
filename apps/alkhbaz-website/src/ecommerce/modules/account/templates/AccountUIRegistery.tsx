import { MyAccountInfoList, ProfileHeaderModal } from './mini';

export type AccountComponentsRegistry = {
  mini: {
    myAccountInfoList: typeof MyAccountInfoList;
    profileModal: typeof ProfileHeaderModal;
  };
};

export const AccountUIRegistry: AccountComponentsRegistry = {
  mini: {
    myAccountInfoList: MyAccountInfoList,
    profileModal: ProfileHeaderModal,
  },
};
