import { Utils } from '@tot/core';

interface IParams {
  values: any;
  formikHelpers: any;
  memberId: string;
  toggleMyAddress: any;
  toast: any;
  handleClose: any;
  t: any;
  handleRefresh: () => void;
}

export const onAddMyAddress = async ({
  formikHelpers,
  handleClose,
  memberId,
  t,
  toast,
  handleRefresh,
  toggleMyAddress,
  values,
}: IParams) => {
  const _updatedAddress = {
    key: values?.id ?? undefined,
    addressType: Number.parseInt(values.addressType),
    firstName: Utils.convertArabicToEnglish(values.firstName),
    lastName: Utils.convertArabicToEnglish(values.lastName),
    phone: Utils.convertArabicToEnglish(values.phone),
    email: Utils.convertArabicToEnglish(values.email),
    countryName: Utils.convertArabicToEnglish(values.countryName),
    countryCode: Utils.convertArabicToEnglish(values.countryCode),
    postalCode: Utils.convertArabicToEnglish(values.city),
    city: Utils.convertArabicToEnglish(values.city),
    regionId: Utils.convertArabicToEnglish(values.regionId),
    regionName: Utils.convertArabicToEnglish(values.regionName),
    address: Utils.convertArabicToEnglish(values.address),
    building: Utils.convertArabicToEnglish(values.building),
    floor: Utils.convertArabicToEnglish(values.floor),
    flat: Utils.convertArabicToEnglish(values.flat),
    isDefault: values.isDefault,
  };

  await toggleMyAddress(
    { memberId, address: _updatedAddress },
    {
      onSuccess: async (data: any) => {
        handleClose();
        handleRefresh();
        toast({
          title: t(`success${values.id ? 'Update' : 'Add'}Msg`),
          variant: 'success',
        });
      },
      onServerError(error: any) {
        toast({
          title: t(`GENERIC_ERR_MSG`),
          variant: 'error',
        });
        formikHelpers.setFieldError('errorSummary', t('GENERIC_ERR_MSG'));
      },
      onValidationError(error: any) {
        toast({
          title: t(`GENERIC_ERR_MSG`),
          variant: 'error',
        });
        formikHelpers.setFieldError('errorSummary', t('GENERIC_ERR_MSG'));
      },
    },
  );
};
export const onUpdateMyAddress = async ({
  formikHelpers,
  handleClose,
  memberId,
  t,
  toast,
  toggleMyAddress,
  values,
  handleRefresh,
}: IParams) => {
  const _address = {
    key: values?.id ?? '',
    id: values?.id ?? '',
    addressType: Number(values?.addressType) || '',
    firstName: values?.firstName ?? '',
    lastName: values?.lastName ?? '',
    phone: values?.phone ?? '',
    email: values?.email ?? '',
    countryName: values?.countryName ?? 'Egypt',
    countryCode: values?.countryCode ?? 'EGY',
    postalCode: values?.city ?? '00202',
    regionId: values?.regionId ?? '',
    city: values?.city ?? '',
    address: values?.address,
    building: values?.building,
    floor: values?.floor,
    flat: values?.flat,
    isDefault: values?.isDefault,
    regionName: values?.regionName,
  };
  await toggleMyAddress(
    { memberId, address: _address },
    {
      onSuccess: async (data: any) => {
        handleClose();
        handleRefresh();
        toast({
          title: t(`success${values?.id ? 'Update' : 'Add'}Msg`),
          variant: 'success',
        });
      },
      onServerError(error: any) {
        toast({
          title: t(`GENERIC_ERR_MSG`),
          variant: 'error',
        });
        formikHelpers.setFieldError('errorSummary', t('GENERIC_ERR_MSG'));
      },
      onValidationError(error: any) {
        toast({
          title: t(`GENERIC_ERR_MSG`),
          variant: 'error',
        });
        formikHelpers.setFieldError('errorSummary', t('GENERIC_ERR_MSG'));
      },
      onError(error: any) {
        toast({
          title: t(`GENERIC_ERR_MSG`),
          variant: 'error',
        });
        formikHelpers.setFieldError('errorSummary', t('GENERIC_ERR_MSG'));
      },
    },
  );
};
