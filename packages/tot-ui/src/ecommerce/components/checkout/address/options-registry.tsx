import { IAddressOptionProps } from './types';
import { FEOption1, FEOption2, LEOption1, LEOption2, LEOption3 } from './options';

export const optionsRegistry = (props: IAddressOptionProps) => {
  const { option, type, ...rest } = props;
  if (type === 'list') {
    switch (option) {
      case 'option1':
        return <LEOption1 {...rest} />;
      case 'option3':
        return <LEOption3 {...rest} />;
      case 'option2':
        return <LEOption2 {...rest} />;
      default:
        return <LEOption1 {...rest} />;
    }
  } else {
    switch (option) {
      case 'option1':
        return <FEOption1 {...rest} />;
      case 'option2':
        return <FEOption2 {...rest} />;
      default:
        return <FEOption1 {...rest} />;
    }
  }
};
