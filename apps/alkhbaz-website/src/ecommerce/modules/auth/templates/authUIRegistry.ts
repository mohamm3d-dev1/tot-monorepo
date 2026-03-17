import { AuthOffcanvasDrawer, ChangePasswordModalWithHeader } from './mini';

export type AuthComponentsRegistry = {
  mini: {
    authOffcanvasDrawer: typeof AuthOffcanvasDrawer;
    changePasswordModalWithHeader: typeof ChangePasswordModalWithHeader;
  };
};

export const authUIRegistry: AuthComponentsRegistry = {
  mini: {
    authOffcanvasDrawer: AuthOffcanvasDrawer,
    changePasswordModalWithHeader: ChangePasswordModalWithHeader,
  },
};
