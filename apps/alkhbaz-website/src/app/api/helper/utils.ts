import { NextRequest } from 'next/server';

export const getLocale = (request: NextRequest): string => {
  const acceptLanguage =
    request.headers.get('accept-language') || request.cookies.get('NEXT_LOCALE')?.value;
  // Use negotiator to parse the header more robustly
  const languages = acceptLanguage?.split(',').map((lang) => lang.trim()) || [];
  return languages.length > 0 && ['ar-EG', 'ar'].includes(languages.at(0) ?? '') ? 'ar' : 'en';
};
