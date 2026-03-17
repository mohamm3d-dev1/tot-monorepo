'use client';
import React, { useEffect, useState } from 'react';
import { X } from 'lucide-react';

import { cn, Button, useQueryParams } from '@tot/ui';

import { LoginForm, SignupForm } from '../molecules';
import { ResponsiveDrawer } from './ResponsiveDrawer';
import { ForgetPasswordEmailForm } from '../molecules/forms';

interface AuthOffcanvasProps {
  searchParams: any;
  session: any;
  t: any;
  onLogin: (values: any, formikHelpers: any) => void;
  onSignup: (values: any, formikHelpers: any) => void;
  tab: 'login' | 'signup';
  setTab: (tab: 'login' | 'signup') => void;
  onResetPassword: (values: any, formikHelpers: any) => void;
}

export const AuthOffcanvasDrawer: React.FC<AuthOffcanvasProps> = ({
  searchParams,
  session,
  t,
  onLogin,
  onSignup,
  setTab,
  onResetPassword,
  tab,
}) => {
  const { modifyQueryParams } = useQueryParams();
  const isOpen = searchParams.get('auth') ? true : false;
  const [forgetPassword, setForgetPassword] = useState(false);
  useEffect(() => {
    if (session?.isAuthorized) {
      modifyQueryParams('auth');
    }
  }, [session?.isAuthorized]);

  const header = (
    <div className='flex flex-row justify-between items-center w-full'>
      <p className='m-0 text-[18px] font-semibold'>
        {forgetPassword ? t('forgetPasswordHeader') : t(tab === 'signup' ? 'signup' : 'login')}
      </p>
      <Button
        variant='ghost'
        aria-label='close'
        onClick={() => {
          setForgetPassword(false);
          modifyQueryParams('auth');
        }}
        className='p-0'
      >
        <X size={24} />
      </Button>
    </div>
  );

  const FieldComponent = ({ children, errors }: { children: any; errors: any }) => {
    return (
      <>
        {errors.errorSummary && (
          <small className='text-red-500 col-span-6 mb-2'>{errors.errorSummary?.toString()}</small>
        )}
        {children}
        <div className='-mt-3'>
          <Button
            variant='ghost'
            aria-label='forget password'
            type='button'
            className='p-0 underline text-primary'
            onClick={() => setForgetPassword(true)}
          >
            {t('forgetPassword')}
          </Button>
        </div>
      </>
    );
  };
  const forgetPasswordContent = (
    <div className='mt-3 border-t border-black/20 pt-5'>
      <div className='flex flex-col'>
        <ForgetPasswordEmailForm t={t} onSubmit={onResetPassword} />
      </div>
    </div>
  );
  const content = (
    <div className='space-y-4'>
      <div className='flex space-x-2 bg-primary/5 mt-3 rounded-full p-2 text-[18px]'>
        <Button
          aria-label='login'
          className={cn(
            'flex-1 py-2 rounded-full font-semibold transition cursor-pointer shadow-none',
            tab === 'login' ? 'bg-primary text-white' : 'bg-transparent text-gray-500',
          )}
          onClick={() => setTab('login')}
        >
          {t('login')}
        </Button>
        <Button
          aria-label='signup'
          className={cn(
            'flex-1 py-2 rounded-full font-semibold transition cursor-pointer shadow-none',
            tab === 'signup' ? 'bg-primary text-white' : 'bg-transparent text-gray-500',
          )}
          onClick={() => setTab('signup')}
        >
          {t('signup')}
        </Button>
      </div>
      <div className='overflow-y-auto'>
        {tab === 'login' ? (
          <div className='flex flex-col'>
            <LoginForm
              t={t}
              onSubmit={onLogin}
              form={{
                FieldComponent: FieldComponent,
              }}
            />
            <div className='flex items-center justify-center mt-2 gap-1'>
              <span className='text-gray'>{t('notHaveAccount')}</span>
              <Button
                aria-label='signup'
                className='cursor-pointer shadow-none text-primary p-0 underline'
                variant='ghost'
                onClick={() => setTab('signup')}
              >
                {t('signup')}
              </Button>
            </div>
          </div>
        ) : (
          <div className='flex flex-col'>
            <SignupForm t={t} onSubmit={onSignup} />
            <div className='flex items-center justify-center mt-2 gap-1'>
              <span className='text-gray'>{t('haveAccount')}</span>
              <Button
                aria-label='login'
                className='cursor-pointer shadow-none text-primary p-0 underline'
                variant='ghost'
                onClick={() => setTab('login')}
              >
                {t('login')}
              </Button>
            </div>
          </div>
        )}
      </div>
    </div>
  );

  return (
    <ResponsiveDrawer
      modalDrawer={{
        content: {
          content: forgetPassword ? forgetPasswordContent : content,
          props: {},
        },
        header: {
          content: header,
          props: {
            className: 'border-gray!',
          },
        },
        wrapperProps: {
          onOpenChange: (open: boolean) => {
            !open && modifyQueryParams('auth');
            setForgetPassword(false);
          },
          open: isOpen,
        },
      }}
      offcanvas={{
        content: {
          content: forgetPassword ? forgetPasswordContent : content,
          props: {},
        },
        header: {
          content: header,
          props: {
            className: 'border-gray/20',
          },
        },
        wrapperProps: {
          onOpenChange: (open: boolean) => {
            !open && modifyQueryParams('auth');
            setForgetPassword(false);
          },
          open: isOpen,
        },
      }}
    />
  );
};
