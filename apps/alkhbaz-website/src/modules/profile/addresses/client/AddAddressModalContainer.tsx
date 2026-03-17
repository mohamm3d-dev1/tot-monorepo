'use client';

import { useCallback, useState } from 'react';
import * as Yup from 'yup';

import { AddressManager } from '@/ecommerce/modules/address';
import { useSonnerToast } from '@tot/ui';
import { useSession } from 'next-auth/react';
import { useTranslations } from 'next-intl';
import { useRouter } from '@navigation';
import { useEgyptAddress } from '@/helpers';

interface IProps {
  locale: string;
}
export const AddAddressModalContainer = ({ locale }: IProps) => {
  const [open, setOpen] = useState(false);
  const t = useTranslations('profile');
  const router = useRouter();
  const { data: session } = useSession();
  const { toast } = useSonnerToast();
  const { regionOptions, districtOptions, setSelectedRegion } = useEgyptAddress({
    locale,
  });
  const handleRefresh = useCallback(() => {
    router.refresh();
  }, [router]);
  const handleModifiedData = (values: any) => {
    const { region, regionId, ...rest } = values;

    return {
      ...rest,
      postalCode: values.city,
      regionId: region?.id,
      regionName: region?.name,
    };
  };
  const handleClose = () => {
    setOpen(false);
  };
  return <div className='pb-2'></div>;
};
