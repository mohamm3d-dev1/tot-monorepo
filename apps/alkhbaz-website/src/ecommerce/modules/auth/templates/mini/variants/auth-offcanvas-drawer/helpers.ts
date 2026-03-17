import { TChangePasswordSubmit } from '@/ecommerce/modules/auth/lib';
import { Utils } from '@tot/core';

export const onUserLogin = async (
  values: any,
  formikHelpers: any,
  getCurrentUser: any,
  login: any,
  onLogin: any,
  t: any,
  cart: any,
  toast: any,
) => {
  await login(
    {
      email: values.email,
      password: values.password,
    },
    {
      onSuccess: async (data: any) => {
        await getCurrentUser(
          {
            accessToken: data.accessToken,
          },
          {
            onSuccess: async (userData: any) => {
              const session = {
                jwt: data,
                user: { ...userData, oldCartId: cart?.id },
              };
              onLogin(session);
            },
            onValidationError(error: any) {
              toast({
                title: t(`invalidEmailOrPassword`),
                variant: 'error',
              });
              formikHelpers.setFieldError('errorSummary', t('genericErrMsg'));
            },
            onServerError(error: any) {
              toast({
                title: t(`invalidEmailOrPassword`),
                variant: 'error',
              });
              formikHelpers.setFieldError('errorSummary', t('genericErrMsg'));
            },
          },
        );
      },
      onServerError(error: any) {
        const modifiedError = Utils.hasPropertyWithSpecificValue(
          { ...(error as any) },
          'errorDescription',
          'The username/password couple is invalid.',
        );

        if (modifiedError) {
          formikHelpers.setFieldError('errorSummary', t('invalidEmailOrPassword'));
          toast({
            title: t(`invalidEmailOrPassword`),
            variant: 'error',
          });
        } else {
          toast({
            title: t(`genericErrMsg`),
            variant: 'error',
          });
          formikHelpers.setFieldError('errorSummary', t('genericErrMsg'));
        }
      },
      onValidationError(error: any) {
        const modifiedError = Utils.hasPropertyWithSpecificValue(
          { ...(error as any) },
          'errorDescription',
          'The username/password couple is invalid.',
        );

        if (modifiedError) {
          formikHelpers.setFieldError('errorSummary', t('invalidEmailOrPassword'));
          toast({
            title: t(`invalidEmailOrPassword`),
            variant: 'error',
          });
        } else {
          toast({
            title: t(`genericErrMsg`),
            variant: 'error',
          });
          formikHelpers.setFieldError('errorSummary', t('genericErrMsg'));
        }
      },
    },
  );
};
export const onUserSignup = async (
  values: any,
  formikHelpers: any,
  signup: any,
  checkEmailUniqueness: any,
  t: any,
  onLogin: () => void,
  toast: any,
) => {
  const { firstName, lastName, email, password, phone } = values;

  await checkEmailUniqueness(email, {
    onSuccess(data: any) {
      signup(
        {
          firstName,
          lastName,
          email,
          password,
          phoneNumber: phone,
          termsAndConditions: true,
        },
        {
          onSuccess() {
            toast({
              title: t(`registerSuccess`),
              variant: 'success',
            });
            onLogin();
          },
          onValidationError(error: any) {
            formikHelpers.setFieldError('errorSummary', t('genericErrMsg'));
          },
          onServerError(error: any) {
            formikHelpers.setFieldError('errorSummary', t('genericErrMsg'));
          },
        },
      );
    },
    onServerError(error: any) {
      toast({
        title: t(`emailExist`),
        variant: 'error',
      });
      formikHelpers.setFieldError('errorSummary', t('emailExist'));
    },
    onValidationError(error: any) {
      toast({
        title: t(`genericErrMsg`),
        variant: 'error',
      });
      formikHelpers.setFieldError('errorSummary', 'Invalid email format.');
    },
  });
};
