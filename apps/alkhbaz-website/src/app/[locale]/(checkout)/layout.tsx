import { MiniHeader } from '@/common';

export default async function Layout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const locale = (await params).locale as 'en' | 'ar';
  return (
    <>
      <MiniHeader />
      {children}
    </>
  );
}
