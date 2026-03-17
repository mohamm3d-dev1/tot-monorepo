// images declarations
import { GDTO } from '@tot/core';

declare module '*.svg' {
  const src: string;
  export default src;
}

declare module '*.gif' {
  const src: string;
  export default src;
}

declare module '*.jpg' {
  const src: string;
  export default src;
}

declare module '*.jpeg' {
  const src: string;
  export default src;
}

declare module '*.png' {
  const src: string;
  export default src;
}

declare module '*.md' {
  const src: string;
  export default src;
}

declare module 'yup' {
  interface StringSchema {
    phone(message?: string): this;
  }
}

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
