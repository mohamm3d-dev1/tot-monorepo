'use client';

import { FormikHelpers } from 'formik';
import { onAddMyAddress, onUpdateMyAddress } from '../../../lib/hooks/helpers';
import { AddressModal } from '@/common/organisms/modal/AddressModal';
import { GetComponentProps } from '@/helpers';

type TAddressModal = Omit<GetComponentProps<typeof AddressModal>, 'onSubmit'> & {
  handleRefresh: () => void;
  toast: any;
  session: any | null;
  t: any;
  handleModifiedData?: (values: any) => any;
  onSubmit?: GetComponentProps<typeof AddressModal>['onSubmit'];
  addMyAddress: any;
  updateMyAddress: any;
  setAddressData?: React.Dispatch<React.SetStateAction<any>>;
  addressData?: any;
};
export const AddressFormModal = ({
  t,
  addMyAddress,
  updateMyAddress,
  handleRefresh,
  toast,
  locale,
  handleModifiedData,
  session,
  addressData,
  setAddressData,
  ...rest
}: TAddressModal) => {
  const handleClose = () => {
    rest.setOpen(false);
  };
  const handleSubmit = async (values: any, formikHelpers: FormikHelpers<any>) => {
    const modifiedData = handleModifiedData ? handleModifiedData(values) : values;

    if (rest?.address?.id) {
      await onUpdateMyAddress({
        values: modifiedData,
        formikHelpers,
        handleClose,
        memberId: session?.user?.memberId ?? '',
        t,
        handleRefresh,
        toast,
        toggleMyAddress: updateMyAddress,
      });
    } else {
      await onAddMyAddress({
        values: modifiedData,
        formikHelpers,
        handleClose,
        memberId: session?.user?.memberId ?? '',
        t,
        handleRefresh,
        toast,
        toggleMyAddress: addMyAddress,
      });
    }
  };
  return (
    <AddressModal
      key={rest?.address?.id}
      setAddressData={setAddressData}
      t={t}
      addressData={addressData}
      locale={locale}
      {...rest}
      onSubmit={rest?.onSubmit ?? handleSubmit}
    />
  );
};
