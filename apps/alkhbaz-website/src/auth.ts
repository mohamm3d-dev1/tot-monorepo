import { GDTO } from '@tot/core';
import type { AuthOptions } from 'next-auth';
import { getServerSession } from 'next-auth';
import CredentialsProvider from 'next-auth/providers/credentials';

const useSecureCookies = process.env.NEXTAUTH_URL?.startsWith('https://');
const cookiePrefix =
  (process.env.SITE_NAME?.replace(' ', '-') ?? '') +
  `${process.env.ENV_ID ? `-${process.env.APP_VERSION}` : ''}`;

// async function refreshAccessToken(jwt: GDTO.IJWT, user: GDTO.IUserDTO) {
//   try {
//     const {
//       data: result,
//       serverError,
//       validationErrors,
//     } = (await Actions.graph.account.refreshToken(jwt.refreshToken ?? '')) ?? {};

//     if (result?.data) {
//       return {
//         user,
//         jwt: {
//           ...result.data,
//           expiresIn: (Date.now() + Number.parseInt((result?.data.expiresIn || '0').toString()) * 1000).toString(),
//         },
//       };
//     } else {
//       throw { user, jwt };
//     }
//   } catch (error) {
//     console.error('RefreshAccessTokenError', error);
//     return {
//       error: 'RefreshAccessTokenError',
//     };
//   }
// }

const options: AuthOptions = {
  pages: {
    signIn: '/auth/login',
    newUser: '/auth/sign-up',
  },
  providers: [
    CredentialsProvider({
      id: 'default',
      name: 'Credentials',
      type: 'credentials',
      credentials: {
        jwt: { type: 'object' },
        user: { type: 'object' },
      },
      //Step:1
      authorize(credentials) {
        // console.group('---------------------authorize---------------------');
        // console.log('authorize has credentials ------> ', !!credentials);
        // console.log('authorize ------> ', credentials);
        // console.groupEnd();
        //console.log('credentials', credentials);

        let user = null;
        if (credentials?.user) {
          user = JSON.parse(credentials.user);
          if (credentials?.jwt) {
            const jwt = JSON.parse(credentials.jwt);
            return {
              user,
              jwt: {
                ...jwt,
                expiresIn: (
                  Date.now() +
                  Number.parseInt((jwt.expiresIn || '0').toString()) * 1000
                ).toString(),
              },
            };
          } else return user;
        } else return user;
      },
    }),
  ],
  debug: process.env.NODE_ENV === 'development',
  session: {
    strategy: 'jwt',
  },
  callbacks: {
    //Step:2 double call token undefined props, then with values
    async jwt({ token, user, trigger, session }) {
      // console.group('---------------------jwt---------------------');
      // console.log('token ------> ', token);
      // console.log('user ------> ', user);
      // console.log('account ------> ', account);
      // console.log('profile ------> ', profile);
      // console.log('trigger ------> ', trigger);
      // console.log('session ------> ', session);
      // console.groupEnd();
      // Return previous token if the access token has not expired yet
      // const cookieSelectedInventory = getCookie('selectedInventory');
      // if (cookieSelectedInventory) {
      //   token = { ...token, selectedInventory: cookieSelectedInventory };
      // }
      if (trigger === 'update' && session?.selectedInventory) {
        token.selectedInventory = session.selectedInventory;
      }
      if (trigger === 'update' && session.user) {
        token.user = session.user;
      }
      if (
        (trigger === 'signIn' &&
          user.jwt &&
          Date.now() < Number.parseInt(user.jwt.expiresIn || '0')) ||
        ('jwt' in token &&
          Date.now() < Number.parseInt(((token.jwt as GDTO.IJWT).expiresIn || '0').toString()))
      ) {
        return { ...token, ...user };
      }
      return { ...token, ...user };
    },
    session({ session, token }) {
      const typedToken = token as any;

      if (typedToken.userName === 'Anonymous') {
        session.user = { ...typedToken, userType: 'customer' };
        session.isAuthorized = false;
      } else {
        const _jwt = token.jwt as GDTO.IJWT | undefined;
        const _user = token.user as (GDTO.IUserDTO & { oldCartId?: string }) | undefined;
        session.user = { ...(_user as any), userType: 'customer' };
        session.jwt = _jwt;
        session.isAuthorized = !!_jwt?.accessToken;
      }
      session.selectedInventory =
        (token?.selectedInventory as GDTO.IFulfillmentCenterDTO) ?? session?.selectedInventory;
      // console.group('---------------------session---------------------');
      // console.log('session ------> ', session);
      // console.log('token ------> ', token);
      // console.log('user ------> ', user);
      // console.groupEnd();
      return session;
    },
  },
  logger: {
    error(code, metadata) {
      console.error(`next-auth-${code}:`, JSON.stringify(metadata));
    },
    warn(code) {
      console.warn(`next-auth-warning: ${JSON.stringify(code)}`);
    },
    debug(code, metadata) {
      console.debug(`next-auth-${code}:`, metadata);
    },
  },
  useSecureCookies,
  cookies: {
    sessionToken: {
      name: useSecureCookies
        ? `__Secure-next-auth.session-token.${cookiePrefix}`
        : `next-auth.session-token.${cookiePrefix}`,
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: useSecureCookies,
      },
    },
    callbackUrl: {
      name: useSecureCookies
        ? `__Secure-next-auth.callback-url.${cookiePrefix}`
        : `next-auth.callback-url.${cookiePrefix}`,
      options: {
        sameSite: 'lax',
        path: '/',
        secure: useSecureCookies,
      },
    },
    csrfToken: {
      name: useSecureCookies
        ? `__Host-next-auth.csrf-token.${cookiePrefix}`
        : `next-auth.csrf-token.${cookiePrefix}`,
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: useSecureCookies,
      },
    },
    pkceCodeVerifier: {
      name: `next-auth.pkce.code_verifier.${cookiePrefix}`,
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: useSecureCookies,
        maxAge: 900,
      },
    },
    state: {
      name: `next-auth.state.${cookiePrefix}`,
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: useSecureCookies,
        maxAge: 900,
      },
    },
    nonce: {
      name: `next-auth.nonce.${cookiePrefix}`,
      options: {
        httpOnly: true,
        sameSite: 'lax',
        path: '/',
        secure: useSecureCookies,
      },
    },
  },
};
(globalThis as any).authOptions = options;

export default options;

export const getServerAuthSession = () => getServerSession(options);
