import { GDTO } from '@tot/core';
import NextAuth from 'next-auth';

declare module 'next-auth' {
  /**
   * Returned by `useSession`, `getSession` and received as a prop on the `SessionProvider` React Context
   */
  interface Session {
    jwt?: GDTO.IJWT;
    user?: GDTO.IUserDTO;
    isAuthorized: boolean;
    selectedInventory?: GDTO.IFulfillmentCenterDTO;
  }

  interface User {
    jwt?: GDTO.IJWT;
    user?: GDTO.IUserDTO & { oldCartId?: string };
  }
}
