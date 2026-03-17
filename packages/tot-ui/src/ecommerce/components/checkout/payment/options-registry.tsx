import { IPaymentOptionProps } from './types';
import { EOption1, EOption2, EOption3 } from './options';

export const optionsRegistry = (props: IPaymentOptionProps) => {
  const { option, ...rest } = props;
  switch (option) {
    case 'option1':
      return <EOption1 {...rest} />;
    case 'option2':
      return <EOption2 {...rest} />;
    case 'option3':
      return <EOption3 {...rest} />;
    default:
      return <EOption1 {...rest} />;
  }
};
