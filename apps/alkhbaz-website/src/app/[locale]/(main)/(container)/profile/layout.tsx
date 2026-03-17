import { ProfileTabs } from '@/modules';
import { ReactNode } from 'react';

import { redirect } from '@navigation';
import { getServerAuthSession } from '@/auth';

type Props = {
  children: ReactNode;
  params: Promise<{ locale: string }>;
};

const Layout = async ({ children, params }: Props) => {
  const session = await getServerAuthSession();
  const { locale } = await params;
  if (!session || !session.isAuthorized || !session.user)
    redirect({
      href: '/?auth=login',
      locale,
    });

  return (
    <div className='container grid grid-cols-1 lg:grid-cols-12 gap-8 my-6 lg:my-8'>
      <div className='lg:col-span-12'>
        <ProfileTabs />
      </div>
      <div className='lg:col-span-12'>{children}</div>
    </div>
  );
};
export default Layout;
