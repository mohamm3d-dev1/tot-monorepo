import { Yup } from '@tot/core';
import { FormFieldType } from '@tot/ui';

export const usePromoCodeInput = (t: any) => {
  const formFields: Array<FormFieldType> = [
    {
      name: 'promoCode',
      label: '',
      type: 'text',
      placeholder: t('promoCode'),
      fieldClassName:
        'h-11 py-2.5 pe-2.5 ps-10 focus:outline-none border-2 border-gray/20 placeholder:text-sm',
      borderColor: 'black/20',
    },
  ];

  const initialValues = {
    promoCode: '',
  };

  const validationSchema = Yup.object().shape({
    promoCode: Yup.string(),
  });

  return { formFields, initialValues, validationSchema };
};
