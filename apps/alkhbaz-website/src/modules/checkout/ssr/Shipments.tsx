import { SSRHandler } from '@/ecommerce/modules/address/lib/ssr-handlers';
import { getServerAuthSession } from '@/auth';
import { redirect } from '@/i18n/navigation';
import { GDTO } from '@tot/core';

import { GuestMessage, Shipment } from '../csr/steps';

export const Shipments = async ({ locale, cart }: { locale: string; cart: GDTO.ICartDTO }) => {
  const session = await getServerAuthSession();
  if (!session?.isAuthorized)
    return (
      <div className='flex flex-col gap-3'>
        <GuestMessage />
        <Shipment cart={cart} />
      </div>
    );
  else {
    const { getMyAddresses } = SSRHandler;
    const { data } = await getMyAddresses(
      {},
      {
        onServerError: () => {
          redirect({ href: '/500', locale });
        },
        onValidationError: () => {
          redirect({ href: '/500', locale });
        },
      },
    );
    return <Shipment addresses={data?.data} cart={cart} />;
  }
};
