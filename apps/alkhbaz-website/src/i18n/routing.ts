import { defineRouting } from 'next-intl/routing';

export const routing = defineRouting({
  // A list of all locales that are supported
  locales: ['ar', 'en'],

  // Used when no locale matches
  defaultLocale: 'ar',

  /*
   *The locale is negotiated based on your routing configuration, taking into account your settings for localePrefix, domains, localeDetection, and localeCookie.
   **By default, prefix-based routing is used to determine the locale of a request.
   **
   **In this case, the locale is detected based on these priorities:
   **
   **A locale prefix is present in the pathname (e.g. /en/about)
   **A cookie is present that contains a previously detected locale
   **A locale can be matched based on the accept-language header
   **As a last resort, the defaultLocale is used
   */
  localeDetection: false,
});
