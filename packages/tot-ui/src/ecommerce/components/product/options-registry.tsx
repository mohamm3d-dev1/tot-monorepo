import { IProductprops } from '../interface';
import { Option1, Option2 } from './options';

export const optionsRegistry = (props: IProductprops) => {
  const { option, ...rest } = props;
  switch (option) {
    case 'option1':
      return <Option1 {...rest} />;
    case 'option2':
      return <Option2 {...rest} />;
    default:
      return <Option2 {...rest} />;
  }
};
