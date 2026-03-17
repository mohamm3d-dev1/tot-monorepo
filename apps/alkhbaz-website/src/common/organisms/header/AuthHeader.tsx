'use client';
import { AuthManager } from '@/ecommerce/modules/auth';
import { signIn, useSession } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import { useSearchParams } from 'next/navigation';

interface IProps {
  locale: string;
}
export const AuthHeader = ({ locale }: IProps) => {
  const t = useTranslations('auth');
  const { data: session } = useSession();
  const searchParams = useSearchParams();
  return (
    <AuthManager
      locale={locale}
      template={{
        option: 'mini',
        variant: {
          option: 'authOffcanvasDrawer',
          props: {
            onLogin: async (session) => {
              signIn('default', {
                jwt: JSON.stringify(session.jwt),
                user: JSON.stringify(session.user),
                callbackUrl: window.location.pathname,
              });
            },
            searchParams: searchParams,
            session: session,
            t,
          },
        },
      }}
    />
  );
};
