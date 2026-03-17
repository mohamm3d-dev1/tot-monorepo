import { FormFieldType, TotForm } from '@tot/ui';
import * as Yup from 'yup';

import { GetComponentProps } from '@/helpers/types-utils';

interface PromoCodeFormProps {
  onSubmit: (values: any, formikHelpers: any) => void;
  t: any;
  wrapperClassName?: string;
  form?: Partial<GetComponentProps<typeof TotForm>>;
}

export const PromoCodeForm = ({ onSubmit, t, wrapperClassName, form }: PromoCodeFormProps) => {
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

  return (
    <TotForm
      onSubmit={onSubmit}
      fields={formFields}
      ActionComponent={() => <></>}
      className={`w-full ${wrapperClassName || ''}`}
      initialValues={initialValues}
      validationSchema={validationSchema}
      {...form}
    />
  );
};
